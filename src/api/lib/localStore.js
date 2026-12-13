import { FREE_SHIPPING_MIN, SHIPPING_FEE, calcDiscount, getProduct } from "@/data/products";

const SESSION_KEY = "greennook-local-session-v1";
const ADDRESSES_KEY = "greennook-local-addresses-v1";
const ORDERS_KEY = "greennook-local-orders-v1";
const CONTACTS_KEY = "greennook-local-contact-messages-v1";
const SUBSCRIBERS_KEY = "greennook-local-subscribers-v1";
const ORDER_SEQUENCE_KEY = "greennook-local-order-sequence-v1";
const WALLETS_KEY = "greennook-local-wallets-v1";
const WALLET_BONUS_RATE = 0.05;
const MEMBERSHIPS_KEY = "greennook-local-memberships-v1";

function read(key, fallback) {
  const value = localStorage.getItem(key);
  return value === null ? fallback : JSON.parse(value);
}

function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function createId(prefix) {
  return `${prefix}-${globalThis.crypto.randomUUID()}`;
}

export function getLocalSession() {
  return read(SESSION_KEY, null);
}

export function setLocalSession(email, fullName) {
  const session = { email: email.trim().toLowerCase(), full_name: fullName.trim() };
  write(SESSION_KEY, session);
  return session;
}

export function clearLocalSession() {
  localStorage.removeItem(SESSION_KEY);
}

export function getLocalAddresses(email) {
  return read(ADDRESSES_KEY, []).filter((address) => address.user_email === email);
}

export function saveLocalAddress(email, data) {
  const addresses = read(ADDRESSES_KEY, []);
  const id = data.id || createId("address");
  const existing = addresses.find((address) => address.id === id);
  const isDefault = data.is_default ?? !addresses.some((address) => address.user_email === email);
  const saved = {
    ...existing,
    ...data,
    id,
    user_email: email,
    is_default: isDefault,
    created_date: existing?.created_date || new Date().toISOString(),
  };
  const updated = addresses
    .filter((address) => address.id !== id)
    .map((address) => (isDefault && address.user_email === email ? { ...address, is_default: false } : address));
  updated.push(saved);
  write(ADDRESSES_KEY, updated);
  return saved;
}

export function deleteLocalAddress(email, id) {
  const addresses = read(ADDRESSES_KEY, []);
  const removed = addresses.find((address) => address.id === id && address.user_email === email);
  const updated = addresses.filter((address) => address.id !== id || address.user_email !== email);
  if (removed?.is_default && updated.some((address) => address.user_email === email)) {
    const first = updated.find((address) => address.user_email === email);
    first.is_default = true;
  }
  write(ADDRESSES_KEY, updated);
}

export function setLocalDefaultAddress(email, id) {
  const addresses = read(ADDRESSES_KEY, []);
  if (!addresses.some((address) => address.id === id && address.user_email === email)) {
    throw new Error("Address not found");
  }
  write(
    ADDRESSES_KEY,
    addresses.map((address) =>
      address.user_email === email ? { ...address, is_default: address.id === id } : address
    )
  );
}

export function getLocalOrders(email) {
  return read(ORDERS_KEY, [])
    .filter((order) => order.user_email === email)
    .sort((a, b) => new Date(b.created_date) - new Date(a.created_date));
}

export function getLocalWallet(email) {
  if (!email) return { balance: 0, transactions: [] };
  const wallets = read(WALLETS_KEY, {});
  const wallet = wallets[email.trim().toLowerCase()];
  if (!wallet) return { balance: 0, transactions: [] };
  return {
    balance: Number.isSafeInteger(wallet.balance) && wallet.balance >= 0 ? wallet.balance : 0,
    transactions: Array.isArray(wallet.transactions) ? wallet.transactions : [],
  };
}

export function getWalletBonus(amount) {
  if (!Number.isSafeInteger(amount) || amount <= 0) return 0;
  return Math.floor(amount * WALLET_BONUS_RATE);
}

export function getMembershipWalletBonus(email, amount) {
  if (!Number.isSafeInteger(amount) || amount <= 0) return 0;
  const membership = getLocalMembership(email);
  const planRates = {
    Sprout: 0.05,
    "Green Grove": 0.08,
    Canopy: 0.12,
  };
  const rate = planRates[membership?.plan] ?? 0.05;
  return Math.floor(amount * rate);
}

export function topUpLocalWallet(email, amount, paymentMethod, signatureConfirmed) {
  if (!email?.trim()) throw new Error("A signed-in account is required to top up the demo wallet.");
  if (!signatureConfirmed) throw new Error("A fresh demo signature is required to top up the wallet.");
  if (![500, 1000, 2000].includes(amount)) {
    throw new Error("Choose a supported demo top-up amount.");
  }
  if (!["promptpay-demo", "bank-transfer-demo"].includes(paymentMethod)) {
    throw new Error("Choose a supported demo top-up method.");
  }

  const normalizedEmail = email.trim().toLowerCase();
  const wallets = read(WALLETS_KEY, {});
  const current = wallets[normalizedEmail] || { balance: 0, transactions: [] };
  const currentBalance = Number.isSafeInteger(current.balance) && current.balance >= 0 ? current.balance : 0;
  const currentTransactions = Array.isArray(current.transactions) ? current.transactions : [];
  const bonus = getMembershipWalletBonus(normalizedEmail, amount);
  const transaction = {
    id: createId("wallet"),
    type: "top-up",
    amount,
    bonus,
    payment_method: paymentMethod,
    signature_confirmed: true,
    created_date: new Date().toISOString(),
    balance_after: currentBalance + amount + bonus,
  };
  const updated = {
    balance: transaction.balance_after,
    transactions: [transaction, ...currentTransactions],
  };
  wallets[normalizedEmail] = updated;
  write(WALLETS_KEY, wallets);
  return updated;
}

export function placeLocalOrder(data) {
  const lines = data.items.map(({ id, qty }) => {
    const product = getProduct(id);
    if (!product) throw new Error(`Unknown product: ${id}`);
    return { id: product.id, name: product.nameTh, qty, price: product.price };
  });
  const subtotal = lines.reduce((sum, line) => sum + line.price * line.qty, 0);
  const discount = calcDiscount(
    lines.map((line) => ({ product: getProduct(line.id), qty: line.qty })),
    data.discountCode || ""
  );
  const payable = subtotal - discount;
  const shipping = payable >= FREE_SHIPPING_MIN ? 0 : SHIPPING_FEE;
  const sequence = Number(localStorage.getItem(ORDER_SEQUENCE_KEY) || 0) + 1;
  const createdDate = new Date().toISOString();
  const session = getLocalSession();
  const paymentMethod = data.paymentMethod;
  if (!data.signatureConfirmed) {
    throw new Error("A fresh demo signature is required to confirm this order.");
  }
  if (!["wallet", "promptpay-demo", "cod-demo"].includes(paymentMethod)) {
    throw new Error("Choose a supported demo payment method.");
  }

  let updatedWallet = null;
  if (paymentMethod === "wallet") {
    if (!session?.email) throw new Error("Sign in to use the demo wallet.");
    const wallets = read(WALLETS_KEY, {});
    const email = session.email.trim().toLowerCase();
    const current = wallets[email] || { balance: 0, transactions: [] };
    const currentBalance = Number.isSafeInteger(current.balance) && current.balance >= 0 ? current.balance : 0;
    const currentTransactions = Array.isArray(current.transactions) ? current.transactions : [];
    const total = payable + shipping;
    if (currentBalance < total) {
      const error = new Error("The demo wallet balance is too low.");
      error.code = "INSUFFICIENT_WALLET_BALANCE";
      throw error;
    }

    const transaction = {
      id: createId("wallet"),
      type: "order",
      amount: -total,
      bonus: 0,
      payment_method: paymentMethod,
      order_number: `GN-${new Date().getFullYear()}${String(sequence).padStart(4, "0")}`,
      created_date: createdDate,
      balance_after: currentBalance - total,
    };
    updatedWallet = {
      email,
      wallets: {
        ...wallets,
        [email]: {
          balance: transaction.balance_after,
          transactions: [transaction, ...currentTransactions],
        },
      },
    };
  }

  const order = {
    id: createId("order"),
    order_number: `GN-${new Date().getFullYear()}${String(sequence).padStart(4, "0")}`,
    user_email: session?.email || "",
    customer_name: data.customer.name,
    phone: data.customer.phone,
    address: data.customer.address,
    province: data.customer.province,
    postal_code: data.customer.postalCode,
    items: lines,
    subtotal,
    discount,
    shipping,
    total: payable + shipping,
    discount_code: (data.discountCode || "").toUpperCase(),
    payment_method: paymentMethod,
    signature_confirmed: true,
    status:
      paymentMethod === "wallet"
        ? "ยืนยันแล้ว"
        : paymentMethod === "cod-demo"
          ? "รอชำระปลายทาง"
          : "รอยืนยันการชำระเงิน",
    note: data.note || "",
    created_date: createdDate,
  };
  const orders = read(ORDERS_KEY, []);
  orders.push(order);
  const previousOrders = localStorage.getItem(ORDERS_KEY);
  const previousWallets = updatedWallet ? localStorage.getItem(WALLETS_KEY) : null;
  const previousSequence = localStorage.getItem(ORDER_SEQUENCE_KEY);
  try {
    if (updatedWallet) write(WALLETS_KEY, updatedWallet.wallets);
    write(ORDERS_KEY, orders);
    localStorage.setItem(ORDER_SEQUENCE_KEY, String(sequence));
  } catch (error) {
    try {
      if (previousOrders === null) localStorage.removeItem(ORDERS_KEY);
      else localStorage.setItem(ORDERS_KEY, previousOrders);
      if (updatedWallet) {
        if (previousWallets === null) localStorage.removeItem(WALLETS_KEY);
        else localStorage.setItem(WALLETS_KEY, previousWallets);
      }
      if (previousSequence === null) localStorage.removeItem(ORDER_SEQUENCE_KEY);
      else localStorage.setItem(ORDER_SEQUENCE_KEY, previousSequence);
    } catch (rollbackError) {
      throw new Error(
        `Order persistence failed and local rollback also failed: ${error.message}; ${rollbackError.message}`,
        { cause: rollbackError }
      );
    }
    throw error;
  }
  return {
    orderNumber: order.order_number,
    subtotal: order.subtotal,
    discount: order.discount,
    shipping: order.shipping,
    total: order.total,
    paymentMethod,
    createdDate,
    walletBalance: updatedWallet?.wallets[updatedWallet.email].balance ?? null,
    signatureConfirmed: true,
  };
}

export function saveLocalContact(data) {
  const messages = read(CONTACTS_KEY, []);
  messages.push({ ...data, id: createId("contact"), created_date: new Date().toISOString() });
  write(CONTACTS_KEY, messages);
  return { ok: true };
}

export function saveLocalSubscriber(email) {
  const normalizedEmail = email.trim().toLowerCase();
  const subscribers = read(SUBSCRIBERS_KEY, []);
  if (!subscribers.some((subscriber) => subscriber.email === normalizedEmail)) {
    subscribers.push({ email: normalizedEmail, created_date: new Date().toISOString() });
    write(SUBSCRIBERS_KEY, subscribers);
  }
  return { ok: true };
}

export function saveLocalMembership(email, plan, billing) {
  const normalizedEmail = email.trim().toLowerCase();
  const memberships = read(MEMBERSHIPS_KEY, {});
  const membership = {
    plan,
    billing,
    email: normalizedEmail,
    created_date: new Date().toISOString(),
  };
  memberships[normalizedEmail] = membership;
  write(MEMBERSHIPS_KEY, memberships);
  return membership;
}

export function getLocalMembership(email) {
  if (!email) return null;
  const normalizedEmail = email.trim().toLowerCase();
  return read(MEMBERSHIPS_KEY, {})[normalizedEmail] || null;
}

export function cancelLocalMembership(email) {
  if (!email) return;
  const normalizedEmail = email.trim().toLowerCase();
  const memberships = read(MEMBERSHIPS_KEY, {});
  delete memberships[normalizedEmail];
  write(MEMBERSHIPS_KEY, memberships);
}
