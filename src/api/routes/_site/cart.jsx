import { useCallback, useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Banknote, Minus, Plus, QrCode, ShoppingBag, Trash2, Truck, User, WalletCards } from "lucide-react";
import { Image } from "@/components/ui/image";
import { useCart } from "@/components/site/CartContext";
import { useAuth } from "@/lib/AuthContext";
import { useLang } from "@/lib/i18n";
import { getLocalAddresses, getLocalWallet, saveLocalAddress } from "@/lib/localStore";
import { placeOrder } from "@/lib/server-fns";
import { FREE_SHIPPING_MIN, SHIPPING_FEE, calcDiscount, formatPrice } from "@/data/products";
import { cn } from "@/lib/utils";
import SignaturePad from "@/components/ui/SignaturePad";
import OrderConfirmationCard from "@/components/ui/OrderConfirmationCard";
import PaymentProcessingOverlay from "@/components/ui/PaymentProcessingOverlay";

export const Route = createFileRoute("/_site/cart")({
  head: () => ({
    meta: [
      { title: "ตะกร้าและสั่งซื้อ — Green Nook" },
      { name: "description", content: "ตรวจรายการสินค้า ใส่โค้ดส่วนลด กรอกที่อยู่จัดส่ง และยืนยันคำสั่งซื้อ" },
    ],
  }),
  component: CartPage,
});

const EMPTY_FORM = { name: "", phone: "", address: "", province: "", postalCode: "", note: "" };
const PAYMENT_CHOICES = [
  { id: "wallet", labelTh: "กระเป๋าเงินจำลอง", labelEn: "Demo wallet", icon: WalletCards },
  { id: "promptpay-demo", labelTh: "พร้อมเพย์จำลอง", labelEn: "Demo PromptPay", icon: QrCode },
  { id: "cod-demo", labelTh: "ชำระปลายทาง", labelEn: "Cash on delivery", icon: Banknote },
];

function CartPage() {
  const { items, subtotal, setQty, removeItem, clear } = useCart();
  const { lang, pick } = useLang();
  const { user, isAuthenticated, isLoadingAuth, navigateToLogin } = useAuth();
  const [step, setStep] = useState(0);
  const [codeInput, setCodeInput] = useState("");
  const [appliedCode, setAppliedCode] = useState("");
  const [codeError, setCodeError] = useState("");
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [addresses, setAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState("");
  const [saveAddress, setSaveAddress] = useState(true);
  const [wallet, setWallet] = useState({ balance: 0, transactions: [] });
  const [paymentMethod, setPaymentMethod] = useState("promptpay-demo");
  const [signatureRevision, setSignatureRevision] = useState(0);
  const [signatureFor, setSignatureFor] = useState("");

  const steps = [pick("ตะกร้า", "Cart"), pick("ที่อยู่จัดส่ง", "Delivery"), pick("ยืนยันรายการ", "Confirm")];

  useEffect(() => {
    if (!isAuthenticated) {
      setAddresses([]);
      return;
    }
    const list = getLocalAddresses(user.email);
    setAddresses(list);
    const preferred = list.find((address) => address.is_default) || list[0];
    if (preferred) {
      setSelectedAddressId(preferred.id);
      setForm((prev) =>
        prev.address
          ? prev
          : {
              ...prev,
              name: prev.name || preferred.recipient_name,
              phone: prev.phone || preferred.phone,
              address: preferred.address,
              province: preferred.province,
              postalCode: preferred.postal_code,
            }
      );
    }
  }, [isAuthenticated, user?.email]);

  useEffect(() => {
    setWallet(isAuthenticated && user?.email ? getLocalWallet(user.email) : { balance: 0, transactions: [] });
  }, [isAuthenticated, user?.email]);

  const discount = calcDiscount(items, appliedCode);
  const payable = subtotal - discount;
  const shipping = payable >= FREE_SHIPPING_MIN ? 0 : SHIPPING_FEE;
  const total = payable + shipping;
  const signatureContextKey = `${signatureRevision}:${paymentMethod}:${total}:${items.map((line) => `${line.id}-${line.qty}`).join("|")}`;
  const hasSignature = signatureFor === signatureContextKey;
  const updateSignature = useCallback(
    (signed) => setSignatureFor(signed ? signatureContextKey : ""),
    [signatureContextKey]
  );
  const invalidateSignature = () => setSignatureRevision((revision) => revision + 1);

  const applyCode = () => {
    invalidateSignature();
    if (codeInput.trim().toUpperCase() !== "NOOK10") {
      setCodeError(pick("โค้ดนี้ใช้ไม่ได้", "That code is not valid"));
      setAppliedCode("");
      return;
    }
    if (!items.some((line) => line.product.category === "kit")) {
      setCodeError(pick("โค้ดนี้ใช้ได้เฉพาะสินค้า Plant Kit", "This code works on Plant Kits only"));
      setAppliedCode("");
      return;
    }
    setCodeError("");
    setAppliedCode(codeInput.trim().toUpperCase());
  };

  const applySavedAddress = (saved) => {
    setSelectedAddressId(saved.id);
    setForm({
      ...form,
      name: saved.recipient_name,
      phone: saved.phone,
      address: saved.address,
      province: saved.province,
      postalCode: saved.postal_code,
    });
    setErrors({});
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = pick("กรุณากรอกชื่อผู้รับ", "Please enter the recipient name");
    if (!/^0\d{9}$/.test(form.phone)) next.phone = pick("เบอร์โทร 10 หลัก เริ่มต้นด้วย 0", "A 10-digit phone number starting with 0");
    if (!form.address.trim()) next.address = pick("กรุณากรอกที่อยู่", "Please enter the address");
    if (!form.province.trim()) next.province = pick("กรุณากรอกจังหวัด", "Please enter the province");
    if (!/^\d{5}$/.test(form.postalCode)) next.postalCode = pick("รหัสไปรษณีย์ 5 หลัก", "A 5-digit postal code");
    return next;
  };

  const confirm = async () => {
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    if (!hasSignature) {
      setErrors((previous) => ({
        ...previous,
        signature: pick("กรุณาวาดลายเซ็นเพื่อยืนยันรายการนี้", "Draw your signature to confirm this order"),
      }));
      return;
    }
    if (paymentMethod === "wallet" && wallet.balance < total) {
      setErrors((previous) => ({
        ...previous,
        payment: pick("ยอดเงินในบัญชีไม่พอ กรุณาเติมเงินหรือเลือกวิธีอื่น", "Wallet balance is too low. Top up or choose another method."),
      }));
      return;
    }
    setSubmitting(true);
    try {
      await new Promise((resolve) => window.setTimeout(resolve, 1300));
      if (isAuthenticated && saveAddress) {
        const existing = addresses.find((a) => a.id === selectedAddressId);
        const unchanged =
          existing &&
          existing.recipient_name === form.name &&
          existing.phone === form.phone &&
          existing.address === form.address &&
          existing.province === form.province &&
          existing.postal_code === form.postalCode;
        if (!unchanged) {
          saveLocalAddress(user.email, {
            id: existing?.id,
            label: pick("ที่อยู่จัดส่ง", "Delivery address"),
            recipient_name: form.name,
            phone: form.phone,
            address: form.address,
            province: form.province,
            postal_code: form.postalCode,
            is_default: addresses.length === 0,
          });
        }
      }

      const response = await placeOrder({
        data: {
          items: items.map((line) => ({ id: line.id, qty: line.qty })),
          discountCode: appliedCode,
          customer: {
            name: form.name,
            phone: form.phone,
            address: form.address,
            province: form.province,
            postalCode: form.postalCode,
          },
          note: form.note,
          paymentMethod,
          signatureConfirmed: true,
        },
      });

      setResult(response);
      if (paymentMethod === "wallet" && user?.email) setWallet(getLocalWallet(user.email));
      clear();
      setStep(2);
    } catch (error) {
      const message =
        error?.code === "INSUFFICIENT_WALLET_BALANCE"
          ? pick("ยอดเงินในบัญชีไม่พอ กรุณาเติมเงินหรือเลือกวิธีอื่น", "Wallet balance is too low. Top up or choose another method.")
          : error?.message === "Sign in to use the demo wallet."
            ? pick("กรุณาเข้าสู่ระบบเพื่อใช้กระเป๋าเงิน", "Sign in to use the demo wallet.")
            : pick("ยืนยันคำสั่งซื้อไม่สำเร็จ ลองอีกครั้งหรือทักไลน์เรา", "We could not place the order. Try again or message us on LINE.");
      setErrors({ form: message });
    } finally {
      setSubmitting(false);
    }
  };

  if (step === 2 && result) {
    return (
      <div className="container-page py-12 sm:py-16">
        <OrderConfirmationCard result={result} lang={lang} pick={pick} isAuthenticated={isAuthenticated} />
      </div>
    );
  }

  return (
    <div className="container-page py-10 sm:py-14">
      {submitting && <PaymentProcessingOverlay paymentMethod={paymentMethod} pick={pick} />}
      <h1 className="font-heading text-[1.75rem] font-semibold sm:text-4xl">{pick("ตะกร้าและสั่งซื้อ", "Cart & checkout")}</h1>

      <div className="mt-6 flex items-center gap-2 text-[13px]">
        {steps.map((label, index) => (
          <div key={label} className="flex items-center gap-2">
            <span
              className={cn(
                "flex h-7 w-7 items-center justify-center rounded-full text-[12px] font-medium",
                index <= step ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"
              )}
            >
              {index + 1}
            </span>
            <span className={cn(index <= step ? "font-medium text-foreground" : "text-muted-foreground")}>{label}</span>
            {index < steps.length - 1 && <span className="mx-1 h-px w-5 bg-border" />}
          </div>
        ))}
      </div>

      {items.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-border py-16 text-center">
          <ShoppingBag className="mx-auto h-8 w-8 text-muted-foreground" strokeWidth={1.5} />
          <p className="mt-3 font-heading text-base font-medium">{pick("ยังไม่มีสินค้าในตะกร้า", "Your cart is empty")}</p>
          <p className="mt-1 text-sm text-muted-foreground">
            {pick("เริ่มจากดูต้นไม้ที่เลี้ยงง่ายที่สุดก่อนก็ได้", "Start with the easiest plants to keep alive.")}
          </p>
          <Link
            to="/shop"
            className="mt-5 inline-flex h-11 items-center rounded-xl bg-primary px-5 text-sm font-medium text-primary-foreground"
          >
            {pick("ไปเลือกสินค้า", "Browse the shop")}
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
          <div>
            <div className="divide-y divide-border/60 rounded-2xl border border-border/70 bg-card">
              {items.map((line) => (
                <div key={line.id} className="flex gap-4 p-4">
                  <Image
                    src={line.product.images[0]}
                    alt={pick(line.product.nameTh, line.product.nameEn)}
                    className="h-20 w-20 rounded-xl"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <Link
                          to="/product/$id"
                          params={{ id: line.id }}
                          className="block truncate font-heading text-[14px] font-medium"
                        >
                          {pick(line.product.nameTh, line.product.nameEn)}
                        </Link>
                        <p className="mt-0.5 text-[13px] text-muted-foreground">
                          {formatPrice(line.product.price, lang)} / {pick("ชิ้น", "each")}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          invalidateSignature();
                          removeItem(line.id);
                        }}
                        className="text-muted-foreground transition-colors hover:text-accent"
                        aria-label={pick(`ลบ ${line.product.nameTh}`, `Remove ${line.product.nameEn}`)}
                      >
                        <Trash2 className="h-4 w-4" strokeWidth={1.7} />
                      </button>
                    </div>
                    <div className="mt-2.5 flex items-center justify-between">
                      <div className="flex h-9 items-center rounded-lg border border-border">
                        <button
                          type="button"
                          onClick={() => {
                            invalidateSignature();
                            setQty(line.id, line.qty - 1);
                          }}
                          className="flex h-9 w-9 items-center justify-center text-foreground/70"
                          aria-label={pick("ลดจำนวน", "Decrease quantity")}
                        >
                          <Minus className="h-3.5 w-3.5" strokeWidth={2} />
                        </button>
                        <span className="w-7 text-center text-[13px] font-medium">{line.qty}</span>
                        <button
                          type="button"
                          onClick={() => {
                            invalidateSignature();
                            setQty(line.id, line.qty + 1);
                          }}
                          className="flex h-9 w-9 items-center justify-center text-foreground/70"
                          aria-label={pick("เพิ่มจำนวน", "Increase quantity")}
                        >
                          <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                        </button>
                      </div>
                      <p className="font-heading text-[14px] font-medium">
                        {formatPrice(line.product.price * line.qty, lang)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {step === 0 && (
              <div className="mt-4 flex flex-wrap items-center gap-3 rounded-2xl border border-border/70 bg-card p-4">
                <input
                  value={codeInput}
                  onChange={(event) => {
                    setCodeInput(event.target.value);
                    setCodeError("");
                  }}
                  placeholder={pick("โค้ดส่วนลด (NOOK10)", "Discount code (NOOK10)")}
                  className="h-11 flex-1 rounded-xl border border-input bg-background px-3.5 text-[14px] uppercase focus:outline-none focus:ring-2 focus:ring-ring"
                />
                <button
                  type="button"
                  onClick={applyCode}
                  className="h-11 rounded-xl border border-primary px-5 text-[14px] font-medium text-primary"
                >
                  {pick("ใช้โค้ด", "Apply")}
                </button>
                {appliedCode && (
                  <p className="w-full text-[12px] text-primary">
                    {pick(`ใช้โค้ด ${appliedCode} แล้ว ลด 10% เฉพาะ Plant Kit`, `Code ${appliedCode} applied: 10% off Plant Kits`)}
                  </p>
                )}
                {codeError && <p className="w-full text-[12px] text-accent">{codeError}</p>}
              </div>
            )}

            {step === 1 && (
              <div className="mt-4 rounded-2xl border border-border/70 bg-card p-5">
                <h2 className="font-heading text-base font-medium">{pick("ที่อยู่จัดส่ง", "Delivery address")}</h2>

                {!isLoadingAuth && !isAuthenticated && (
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-secondary/50 p-3.5 text-[13px]">
                    <p className="flex items-center gap-2 text-foreground/80">
                      <User className="h-4 w-4 text-primary" strokeWidth={1.7} />
                      {pick("เข้าสู่ระบบเพื่อใช้ที่อยู่ที่บันทึกไว้", "Sign in to use your saved addresses")}
                    </p>
                    <button
                      type="button"
                      onClick={() => navigateToLogin()}
                      className="font-medium text-primary hover:underline"
                    >
                      {pick("เข้าสู่ระบบ", "Sign in")}
                    </button>
                  </div>
                )}

                {addresses.length > 0 && (
                  <div className="mt-4">
                    <p className="text-[13px] font-medium text-foreground/80">
                      {pick("ที่อยู่ที่บันทึกไว้", "Saved addresses")}
                    </p>
                    <div className="mt-2 grid gap-2">
                      {addresses.map((saved) => (
                        <button
                          key={saved.id}
                          type="button"
                          onClick={() => applySavedAddress(saved)}
                          className={cn(
                            "rounded-xl border p-3 text-left text-[13px] transition-colors",
                            selectedAddressId === saved.id
                              ? "border-primary bg-secondary/50"
                              : "border-border bg-background hover:border-primary/40"
                          )}
                        >
                          <span className="flex items-center gap-2 font-medium">
                            {saved.recipient_name}
                            {saved.is_default && (
                              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] text-primary">
                                {pick("ค่าเริ่มต้น", "Default")}
                              </span>
                            )}
                          </span>
                          <span className="mt-0.5 block text-muted-foreground">
                            {saved.phone} · {saved.address} {saved.province} {saved.postal_code}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <Field label={pick("ชื่อผู้รับ", "Recipient")} error={errors.name}>
                    <input
                      value={form.name}
                      onChange={(event) => setForm({ ...form, name: event.target.value })}
                      className="h-11 w-full rounded-xl border border-input bg-background px-3.5 text-[14px] focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </Field>
                  <Field label={pick("เบอร์โทร", "Phone")} error={errors.phone}>
                    <input
                      value={form.phone}
                      onChange={(event) => setForm({ ...form, phone: event.target.value })}
                      inputMode="numeric"
                      placeholder="08xxxxxxxx"
                      className="h-11 w-full rounded-xl border border-input bg-background px-3.5 text-[14px] focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </Field>
                  <div className="sm:col-span-2">
                    <Field label={pick("ที่อยู่", "Address")} error={errors.address}>
                      <textarea
                        value={form.address}
                        onChange={(event) => setForm({ ...form, address: event.target.value })}
                        rows={3}
                        placeholder={pick(
                          "บ้านเลขที่ / คอนโด / ห้อง / ถนน / เขต",
                          "House number / condo / unit / street / district"
                        )}
                        className="w-full rounded-xl border border-input bg-background p-3.5 text-[14px] focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                    </Field>
                  </div>
                  <Field label={pick("จังหวัด", "Province")} error={errors.province}>
                    <input
                      value={form.province}
                      onChange={(event) => setForm({ ...form, province: event.target.value })}
                      className="h-11 w-full rounded-xl border border-input bg-background px-3.5 text-[14px] focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </Field>
                  <Field label={pick("รหัสไปรษณีย์", "Postal code")} error={errors.postalCode}>
                    <input
                      value={form.postalCode}
                      onChange={(event) => setForm({ ...form, postalCode: event.target.value })}
                      inputMode="numeric"
                      placeholder="10110"
                      className="h-11 w-full rounded-xl border border-input bg-background px-3.5 text-[14px] focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </Field>
                  <div className="sm:col-span-2">
                    <Field label={pick("หมายเหตุถึงร้าน (ไม่บังคับ)", "Note for us (optional)")}>
                      <input
                        value={form.note}
                        onChange={(event) => setForm({ ...form, note: event.target.value })}
                        placeholder={pick("เช่น ฝากไว้ที่นิติบุคคล", "e.g. leave it with the lobby")}
                        className="h-11 w-full rounded-xl border border-input bg-background px-3.5 text-[14px] focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                    </Field>
                  </div>
                </div>

                {isAuthenticated && (
                  <label className="mt-4 flex items-center gap-2.5 text-[13px] text-foreground/80">
                    <input
                      type="checkbox"
                      checked={saveAddress}
                      onChange={(event) => setSaveAddress(event.target.checked)}
                      className="h-4 w-4 rounded border-input accent-[hsl(var(--primary))]"
                    />
                    {pick("บันทึกที่อยู่นี้ไว้ในบัญชีของฉัน", "Save this address to my account")}
                  </label>
                )}

                <section className="mt-5 border-t border-border/70 pt-5">
                  <div className="flex flex-wrap items-end justify-between gap-2">
                    <div>
                      <h3 className="font-heading text-[15px] font-medium">{pick("เลือกวิธีชำระเงิน", "Choose a payment method")}</h3>
                      <p className="mt-1 text-[11px] text-muted-foreground">
                        {pick("ทุกตัวเลือกเป็นเดโม ไม่มีการเรียกเก็บเงินจริง", "All options are demos; no real payment is taken")}
                      </p>
                    </div>
                    <span className="rounded-full bg-secondary px-2.5 py-1 text-[10px] font-medium text-primary">
                      {pick(`ยอดชำระ ${formatPrice(total, lang)}`, `Total ${formatPrice(total, lang)}`)}
                    </span>
                  </div>

                  <div className="mt-3 grid gap-2">
                    {PAYMENT_CHOICES.map(({ id, labelTh, labelEn, icon: Icon }) => {
                      const disabled = id === "wallet" && !isAuthenticated;
                      return (
                        <label
                          key={id}
                          className={cn(
                            "flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors",
                            paymentMethod === id ? "border-primary bg-secondary/35" : "border-border/70 bg-background",
                            disabled && "cursor-not-allowed opacity-55"
                          )}
                        >
                          <input
                            type="radio"
                            name="checkout-payment-method"
                            checked={paymentMethod === id}
                            disabled={disabled}
                            onChange={() => {
                              setPaymentMethod(id);
                              invalidateSignature();
                              setErrors((previous) => ({ ...previous, payment: "", signature: "" }));
                            }}
                            className="mt-1 accent-[hsl(var(--primary))]"
                          />
                          <Icon className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={1.7} />
                          <span className="min-w-0 flex-1">
                            <span className="block text-[13px] font-medium">{pick(labelTh, labelEn)}</span>
                            <span className="mt-0.5 block text-[11px] text-muted-foreground">
                              {id === "wallet"
                                ? isAuthenticated
                                  ? pick(`ยอดคงเหลือ ${formatPrice(wallet.balance, lang)}`, `Balance ${formatPrice(wallet.balance, lang)}`)
                                  : pick("เข้าสู่ระบบเพื่อใช้กระเป๋าเงิน", "Sign in to use the wallet")
                                : id === "promptpay-demo"
                                  ? pick("ตัวเลือกพร้อมเพย์จำลอง ไม่มีการโอนเงินจริง", "Simulated PromptPay; no real transfer")
                                  : pick("ชำระเมื่อรับสินค้า (จำลอง)", "Pay when the order arrives (demo)")}
                            </span>
                          </span>
                        </label>
                      );
                    })}
                  </div>

                  {paymentMethod === "wallet" && wallet.balance < total && (
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-300/70 bg-amber-50 px-3.5 py-3 text-[12px] text-amber-950">
                      <span>{pick("ยอดเงินไม่พอสำหรับคำสั่งซื้อนี้", "Your wallet balance does not cover this order")}</span>
                      <Link to="/wallet" className="font-semibold underline underline-offset-2">
                        {pick("ไปเติมเงิน", "Top up wallet")}
                      </Link>
                    </div>
                  )}
                  {errors.payment && <p className="mt-2 text-[12px] text-accent">{errors.payment}</p>}

                  <div className="mt-5">
                    <div className="mb-2">
                      <h3 className="text-[13px] font-medium">{pick("ลายเซ็นยืนยันการชำระเงิน", "Signature confirmation")}</h3>
                      <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                        {pick(
                          "วาดใหม่ทุกครั้งก่อนสั่งซื้อ ใช้เป็นการยืนยันในเดโมเท่านั้น และไม่บันทึกภาพลายเซ็น",
                          "Draw a fresh signature for each order. It only confirms this demo and the image is not stored."
                        )}
                      </p>
                    </div>
                    <SignaturePad key={signatureContextKey} onChange={updateSignature} />
                    {errors.signature && <p className="mt-2 text-[12px] text-accent">{errors.signature}</p>}
                  </div>
                </section>
              </div>
            )}

            <div className="mt-4 flex flex-wrap gap-3">
              {step === 0 ? (
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex h-12 flex-1 items-center justify-center rounded-xl bg-primary px-6 text-[15px] font-medium text-primary-foreground hover:bg-primary/90 sm:flex-none"
                >
                  {pick("ไปที่อยู่จัดส่ง", "Continue to delivery")}
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => setStep(0)}
                    className="inline-flex h-12 items-center justify-center rounded-xl border border-border bg-card px-5 text-[14px] font-medium"
                  >
                    {pick("ย้อนกลับ", "Back")}
                  </button>
                  <button
                    type="button"
                    onClick={confirm}
                    disabled={submitting}
                    className="inline-flex h-12 flex-1 items-center justify-center rounded-xl bg-primary px-6 text-[15px] font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-60"
                  >
                    {submitting
                      ? pick("กำลังยืนยัน...", "Placing order...")
                      : pick("ลงลายเซ็นและยืนยันคำสั่งซื้อ", "Sign & place order")}
                  </button>
                </>
              )}
            </div>
            {errors.form && <p className="mt-2 text-[13px] text-accent">{errors.form}</p>}
          </div>

          <aside className="lg:sticky lg:top-28 lg:h-fit">
            <div className="rounded-2xl border border-border/70 bg-card p-6">
              <h2 className="font-heading text-base font-medium">{pick("สรุปยอด", "Order summary")}</h2>
              <dl className="mt-4 space-y-2.5 text-[14px]">
                <Row label={pick("ราคาสินค้า", "Items")} value={formatPrice(subtotal, lang)} />
                {discount > 0 && <Row label={pick("ส่วนลด NOOK10", "NOOK10 discount")} value={`- ${formatPrice(discount, lang)}`} />}
                <Row
                  label={pick("ค่าส่ง", "Shipping")}
                  value={shipping === 0 ? pick("ฟรี", "Free") : formatPrice(shipping, lang)}
                />
                <div className="flex items-center justify-between border-t border-border/60 pt-3 font-heading text-base font-semibold">
                  <dt>{pick("ยอดรวมสุทธิ", "Total")}</dt>
                  <dd>{formatPrice(total, lang)}</dd>
                </div>
              </dl>
              {shipping > 0 && (
                <p className="mt-3 rounded-xl bg-secondary/50 px-3 py-2 text-[12px] text-foreground/75">
                  {pick(
                    `ซื้อเพิ่มอีก ${formatPrice(FREE_SHIPPING_MIN - payable)} เพื่อรับส่งฟรี`,
                    `Add ${formatPrice(FREE_SHIPPING_MIN - payable, "en")} more for free shipping`
                  )}
                </p>
              )}
              <p className="mt-4 flex items-center gap-2 text-[12px] text-muted-foreground">
                <Truck className="h-3.5 w-3.5" strokeWidth={1.7} />{" "}
                {pick("ส่งภายใน 1–3 วันทำการ · รับประกัน 14 วัน", "Ships in 1–3 working days · 14-day guarantee")}
              </p>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="font-medium">{value}</dd>
    </div>
  );
}

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[13px] font-medium text-foreground/80">{label}</span>
      {children}
      {error && <span className="mt-1 block text-[12px] text-accent">{error}</span>}
    </label>
  );
}