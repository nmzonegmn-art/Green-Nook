import { useCallback, useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowDownLeft, ArrowLeft, ArrowUpRight, BadgePercent, CircleHelp, Coins, Leaf, WalletCards } from "lucide-react";
import { toast } from "sonner";
import { formatPrice } from "@/data/products";
import { useAuth } from "@/lib/AuthContext";
import { useLang } from "@/lib/i18n";
import { getLocalMembership, getLocalWallet, getMembershipWalletBonus, topUpLocalWallet } from "@/lib/localStore";
import SignaturePad from "@/components/ui/SignaturePad";
import PaymentProcessingOverlay from "@/components/ui/PaymentProcessingOverlay";
import WalletTopUpReceipt from "@/components/ui/WalletTopUpReceipt";

const PACKAGES = [
  { amount: 500, name: "Sprout", coin: "from-amber-200 via-amber-400 to-amber-700" },
  { amount: 1000, name: "Canopy", coin: "from-slate-100 via-slate-300 to-slate-500", popular: true },
  { amount: 2000, name: "Grove", coin: "from-yellow-200 via-yellow-400 to-amber-600" },
];

const PAYMENT_METHODS = [
  { id: "promptpay-demo", th: "พร้อมเพย์จำลอง", en: "Demo PromptPay" },
  { id: "bank-transfer-demo", th: "โอนผ่านธนาคารจำลอง", en: "Demo bank transfer" },
];

const paymentLabel = (method, pick) => {
  if (method === "promptpay-demo") return pick("พร้อมเพย์ (จำลอง)", "PromptPay (demo)");
  if (method === "bank-transfer-demo") return pick("โอนผ่านธนาคาร (จำลอง)", "Bank transfer (demo)");
  if (method === "wallet") return pick("กระเป๋าเงินจำลอง", "Demo wallet");
  if (method === "cod-demo") return pick("ชำระปลายทาง (จำลอง)", "Cash on delivery (demo)");
  return method || pick("ไม่ระบุ", "Not specified");
};

export default function WalletPage() {
  const { user } = useAuth();
  const { lang, pick } = useLang();
  const [wallet, setWallet] = useState({ balance: 0, transactions: [] });
  const membership = getLocalMembership(user?.email);
  const membershipBonusRate = membership?.plan === "Canopy" ? 12 : membership?.plan === "Green Grove" ? 8 : 5;
  const [selectedAmount, setSelectedAmount] = useState(1000);
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_METHODS[0].id);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [signatureRevision, setSignatureRevision] = useState(0);
  const [signatureFor, setSignatureFor] = useState("");
  const [signatureError, setSignatureError] = useState("");
  const [receipt, setReceipt] = useState(null);

  useEffect(() => {
    if (!user?.email) return;
    setWallet(getLocalWallet(user.email));
    setLoading(false);
  }, [user?.email]);

  const selectedBonus = getMembershipWalletBonus(user?.email, selectedAmount);
  const signatureContextKey = `${signatureRevision}:${selectedAmount}:${paymentMethod}`;
  const hasSignature = signatureFor === signatureContextKey;
  const updateSignature = useCallback(
    (signed) => {
      setSignatureFor(signed ? signatureContextKey : "");
      if (signed) setSignatureError("");
    },
    [signatureContextKey]
  );
  const invalidateSignature = () => {
    setSignatureRevision((revision) => revision + 1);
    setSignatureError("");
  };

  const addFunds = async () => {
    if (!hasSignature) {
      setSignatureError(pick("กรุณาวาดลายเซ็นก่อนเติมเครดิตทุกครั้ง", "Draw a fresh signature before each top-up"));
      return;
    }
    setSubmitting(true);
    try {
      await new Promise((resolve) => window.setTimeout(resolve, 900));
      const updatedWallet = topUpLocalWallet(user.email, selectedAmount, paymentMethod, true);
      const transaction = updatedWallet.transactions[0];
      setWallet(updatedWallet);
      setSignatureRevision((revision) => revision + 1);
      setSignatureFor("");
      setReceipt({
        transactionId: transaction.id,
        paymentMethod: transaction.payment_method,
        amount: transaction.amount,
        bonus: transaction.bonus,
        creditedAmount: transaction.amount + transaction.bonus,
        balanceAfter: transaction.balance_after,
        createdDate: transaction.created_date,
      });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : pick("เติมเครดิตไม่สำเร็จ", "Could not add demo credit"));
    } finally {
      setSubmitting(false);
    }
  };

  if (receipt) {
    return (
      <div className="container-page py-8 sm:py-12">
        <WalletTopUpReceipt
          receipt={receipt}
          lang={lang}
          pick={pick}
          onBackToWallet={() => setReceipt(null)}
        />
      </div>
    );
  }

  return (
    <div className="container-page py-8 sm:py-12">
      {submitting && <PaymentProcessingOverlay paymentMethod={paymentMethod} pick={pick} />}
      <Link
        to="/account"
        className="mb-5 inline-flex items-center gap-2 text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        {pick("กลับไปบัญชีของฉัน", "Back to my account")}
      </Link>

      <header className="relative isolate overflow-hidden rounded-[1.75rem] border border-[hsl(98_24%_42%/0.25)] bg-[linear-gradient(130deg,hsl(141_24%_18%),hsl(141_18%_25%)_58%,hsl(98_24%_31%))] px-6 py-8 text-[hsl(54_30%_94%)] shadow-[0_24px_70px_-44px_hsl(141_30%_10%/0.75)] sm:px-9 sm:py-10">
        <span className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border border-white/10 shadow-[inset_0_0_0_2rem_rgba(255,255,255,0.025),inset_0_0_0_4rem_rgba(255,255,255,0.02)]" />
        <div className="relative z-[1] grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div className="max-w-2xl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[hsl(98_32%_81%)]">
              GREEN NOOK <span className="mx-1.5 text-white/35">/</span> {pick("บัญชีเงินฝาก", "DEMO WALLET")}
            </p>
            <h1 className="mt-4 font-heading text-3xl font-semibold leading-tight sm:text-4xl">
              {pick("กระเป๋าเงินและโปรโมชันสมาชิก", "Wallet & member offers")}
            </h1>
            <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-white/75 sm:text-[15px]">
              {pick(
                `เติมเครดิตจำลองรับโบนัส ${membershipBonusRate}% และใช้ยอดคงเหลือชำระคำสั่งซื้อในเดโม`,
                `Add demo credit for a ${membershipBonusRate}% bonus, then use the balance for demo orders.`
              )}
            </p>
          </div>
          <div className="min-w-[220px] rounded-2xl border border-white/15 bg-white/[0.08] p-4 backdrop-blur-md">
            <span className="flex items-center gap-2 text-[12px] text-white/70">
              <WalletCards className="h-4 w-4" />
              {pick("ยอดเงินจำลองคงเหลือ", "Demo wallet balance")}
            </span>
            <p className="mt-2 font-heading text-3xl font-semibold">
              {loading ? "—" : formatPrice(wallet.balance, lang)}
            </p>
            <span className="mt-1 block text-[11px] text-white/55">
              {pick("ผูกกับบัญชีนี้ในเบราว์เซอร์", "Stored for this account in this browser")}
            </span>
          </div>
        </div>
      </header>

      <div className="mt-6 grid items-start gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(300px,0.8fr)]">
        <main className="space-y-5">
          <section className="rounded-2xl border border-border/70 bg-card p-5 shadow-[0_16px_45px_-35px_rgba(38,55,32,0.45)] sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="eyebrow">{pick("GREEN NOOK CLUB", "GREEN NOOK CLUB")}</p>
                <h2 className="mt-1 font-heading text-xl font-semibold">
                  {pick("เติมเงินรับโบนัสเพิ่ม", "Add credit, get a bonus")}
                </h2>
                <p className="mt-1 text-[13px] text-muted-foreground">
                  {pick(`รับโบนัสเครดิต ${membershipBonusRate}% ทุกแพ็ก · ไม่มีค่ารายเดือน`, `Get ${membershipBonusRate}% bonus credit on every package · no monthly fee`)}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5 text-[11px] font-semibold text-primary">
                <BadgePercent className="h-3.5 w-3.5" />
                {pick(`โบนัส ${membershipBonusRate}%`, `${membershipBonusRate}% bonus`)}
              </span>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {PACKAGES.map((pack) => {
                const active = selectedAmount === pack.amount;
                const bonus = getMembershipWalletBonus(user?.email, pack.amount);
                return (
                  <button
                    key={pack.amount}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setSelectedAmount(pack.amount);
                      invalidateSignature();
                    }}
                    className={`relative rounded-2xl border p-4 text-left transition-all ${
                      active
                        ? "border-primary bg-secondary/45 shadow-[0_12px_30px_-20px_hsl(var(--primary))]"
                        : "border-border/70 bg-background hover:border-primary/40"
                    }`}
                  >
                    {pack.popular && (
                      <span className="absolute -top-2 right-3 rounded-full bg-primary px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-primary-foreground">
                        {pick("ยอดนิยม", "POPULAR")}
                      </span>
                    )}
                    <span
                      className={`mx-auto grid h-14 w-14 place-items-center rounded-full border border-white/50 bg-gradient-to-br ${pack.coin} shadow-[inset_2px_3px_5px_rgba(255,255,255,0.7),inset_-4px_-5px_8px_rgba(55,45,20,0.25),0_8px_14px_-7px_rgba(30,40,25,0.65)]`}
                    >
                      <span className="grid h-10 w-10 place-items-center rounded-full border border-white/45 bg-white/10 text-amber-950/75 shadow-[inset_0_0_0_2px_rgba(255,255,255,0.12)]">
                        <Leaf className="h-5 w-5" strokeWidth={2} />
                      </span>
                    </span>
                    <span className="mt-3 block text-center text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                      {pack.name}
                    </span>
                    <span className="mt-1 block text-center font-heading text-lg font-semibold">
                      {formatPrice(pack.amount, lang)}
                    </span>
                    <span className="mt-1 block text-center text-[11px] font-medium text-primary">
                      + {formatPrice(bonus, lang)} {pick("โบนัส", "bonus")}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 grid gap-2 sm:grid-cols-2">
              {PAYMENT_METHODS.map((method) => (
                <label
                  key={method.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition-colors ${
                    paymentMethod === method.id ? "border-primary bg-secondary/35" : "border-border/70"
                  }`}
                >
                  <input
                    type="radio"
                    name="wallet-topup-method"
                    value={method.id}
                    checked={paymentMethod === method.id}
                    onChange={() => {
                      setPaymentMethod(method.id);
                      invalidateSignature();
                    }}
                    className="mt-0.5 accent-[hsl(var(--primary))]"
                  />
                  <span>
                    <span className="block text-[13px] font-medium">{pick(method.th, method.en)}</span>
                    <span className="mt-0.5 block text-[11px] text-muted-foreground">
                      {pick("ตัวเลือกชำระเงินสำหรับเดโมเท่านั้น", "Demo payment option only")}
                    </span>
                  </span>
                </label>
              ))}
            </div>

            <div className="mt-5">
              <div className="mb-2">
                <h3 className="text-[13px] font-medium">{pick("เซ็นยืนยันการเติมเครดิต", "Sign to confirm top-up")}</h3>
                <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                  {pick(
                    "วาดลายเซ็นใหม่ทุกครั้งก่อนเติมเงิน บันทึกเฉพาะสถานะยืนยัน ไม่เก็บภาพลายเซ็น",
                    "Draw a fresh signature for every top-up. Only the confirmation status is saved; the signature image is not stored."
                  )}
                </p>
              </div>
              <SignaturePad key={signatureContextKey} onChange={updateSignature} />
              {signatureError && <p className="mt-2 text-[12px] text-accent">{signatureError}</p>}
            </div>

            <button
              type="button"
              onClick={addFunds}
              disabled={submitting || loading}
              className="mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 text-[14px] font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Coins className="h-4 w-4" />
              {submitting
                ? pick("กำลังเติมเครดิต...", "Adding demo credit...")
                : pick(
                    `เติม ${formatPrice(selectedAmount + selectedBonus, lang)} รวมโบนัส`,
                    `Add ${formatPrice(selectedAmount + selectedBonus, lang)} including bonus`
                  )}
            </button>
          </section>

          <section className="rounded-2xl border border-border/70 bg-card p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="eyebrow">{pick("กิจกรรมบัญชี", "ACCOUNT ACTIVITY")}</p>
                <h2 className="mt-1 font-heading text-lg font-semibold">{pick("ประวัติรายการ", "Transaction history")}</h2>
              </div>
              <ArrowDownLeft className="h-5 w-5 text-primary" />
            </div>
            {wallet.transactions.length === 0 ? (
              <div className="mt-4 rounded-xl border border-dashed border-border px-4 py-8 text-center">
                <p className="text-[13px] font-medium">{pick("ยังไม่มีรายการในกระเป๋าเงิน", "No wallet activity yet")}</p>
                <p className="mt-1 text-[12px] text-muted-foreground">
                  {pick("รายการเติมเงินและชำระด้วยเครดิตจะแสดงที่นี่", "Top-ups and wallet purchases will appear here")}
                </p>
              </div>
            ) : (
              <ul className="mt-4 divide-y divide-border/70">
                {wallet.transactions.map((transaction) => {
                  const isTopUp = transaction.type === "top-up";
                  const date = new Date(transaction.created_date).toLocaleString(lang === "en" ? "en-GB" : "th-TH", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                    timeZone: "Asia/Bangkok",
                  });
                  return (
                    <li key={transaction.id} className="flex items-center justify-between gap-4 py-3">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-secondary text-primary">
                        {isTopUp ? <ArrowDownLeft className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[13px] font-medium">
                          {isTopUp ? pick("เติมเครดิตจำลอง", "Demo wallet top-up") : pick("ชำระคำสั่งซื้อ", "Order payment")}
                        </span>
                        <span className="mt-0.5 block text-[11px] text-muted-foreground">
                          {date} · {paymentLabel(transaction.payment_method, pick)}
                          {isTopUp && transaction.bonus > 0 && ` · ${pick("โบนัส", "bonus")} ${formatPrice(transaction.bonus, lang)}`}
                          {transaction.signature_confirmed && ` · ${pick("เซ็นยืนยันแล้ว", "Signature confirmed")}`}
                          {transaction.order_number ? ` · ${transaction.order_number}` : ""}
                        </span>
                      </span>
                      <span className={`shrink-0 text-[13px] font-semibold ${isTopUp ? "text-primary" : "text-foreground"}`}>
                        {isTopUp ? "+" : "−"}
                        {formatPrice(Math.abs(transaction.amount), lang)}
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </main>

        <aside className="space-y-4 lg:sticky lg:top-24">
          <section className="rounded-2xl border border-border/70 bg-card p-5">
            <div className="flex items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-secondary text-primary">
                <CircleHelp className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-heading text-[15px] font-semibold">{pick("บัญชีรับเงินฝาก", "Deposit account")}</h2>
                <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">
                  {pick(
                    "ยังไม่ได้เชื่อมบัญชีธนาคารหรือผู้ให้บริการชำระเงินจริง จึงไม่มีเลขบัญชีให้โอน",
                    "No bank account or payment provider is connected, so there are no real transfer details."
                  )}
                </p>
              </div>
            </div>
            <div className="mt-4 rounded-xl bg-secondary/45 p-3 text-[11px] leading-relaxed text-foreground/75">
              {pick(
                "กดเติมเครดิตเพื่อเพิ่มยอดจำลองในเบราว์เซอร์เท่านั้น ไม่มีการตัดเงินจริง",
                "Adding credit only updates this browser's demo balance. No real payment is processed."
              )}
            </div>
          </section>
          <section className="rounded-2xl border border-[hsl(98_24%_42%/0.2)] bg-[linear-gradient(145deg,hsl(98_35%_94%),hsl(54_38%_97%))] p-5">
            <span className="inline-flex items-center gap-2 text-primary">
              <BadgePercent className="h-4 w-4" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em]">MEMBER PERK</span>
            </span>
            <h2 className="mt-2 font-heading text-lg font-semibold">
              {pick("เติมเครดิต คุ้มกว่าชำระปลายทาง", "Top up for a little extra")}
            </h2>
            <p className="mt-2 text-[12px] leading-relaxed text-foreground/70">
              {pick(
                `ทุกแพ็กเติมเงินของคุณได้รับโบนัส ${membershipBonusRate}% จากแพ็กเกจสมาชิก ส่วนชำระปลายทางไม่มีโบนัสในเดโมนี้`,
                `Every wallet package gives you a ${membershipBonusRate}% member bonus. Cash on delivery does not earn a bonus in this demo.`
              )}
            </p>
            <Link to="/account" className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-semibold text-primary hover:underline">
              {pick("กลับไปหน้าบัญชี", "Return to account")}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </section>
        </aside>
      </div>
    </div>
  );
}
