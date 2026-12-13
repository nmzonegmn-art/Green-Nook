import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, CheckCircle2, FileCheck2, WalletCards } from "lucide-react";
import { formatPrice } from "@/data/products";

const paymentLabel = (method, pick) => {
  if (method === "promptpay-demo") return pick("พร้อมเพย์ (จำลอง)", "PromptPay (demo)");
  if (method === "bank-transfer-demo") return pick("โอนผ่านธนาคาร (จำลอง)", "Bank transfer (demo)");
  return method || pick("ไม่ระบุ", "Not specified");
};

export default function WalletTopUpReceipt({ receipt, lang, pick, onBackToWallet }) {
  const dateTime = new Date(receipt.createdDate).toLocaleString(lang === "en" ? "en-GB" : "th-TH", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Bangkok",
  });

  return (
    <motion.section
      initial={{ opacity: 0, y: 12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      aria-live="polite"
      className="mx-auto w-full max-w-lg"
    >
      <button
        type="button"
        onClick={onBackToWallet}
        className="mb-4 inline-flex items-center gap-2 text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        {pick("กลับไปกระเป๋าเงิน", "Back to wallet")}
      </button>

      <div className="overflow-hidden rounded-[1.5rem] border border-border/70 bg-card shadow-[0_24px_70px_-42px_rgba(38,55,32,0.55)]">
        <header className="relative overflow-hidden bg-[linear-gradient(130deg,hsl(141_24%_18%),hsl(141_18%_25%)_58%,hsl(98_24%_31%))] px-6 py-7 text-center text-[hsl(54_30%_94%)] sm:px-8">
          <span className="pointer-events-none absolute -right-10 -top-20 h-48 w-48 rounded-full border border-white/10" />
          <span className="relative mx-auto grid h-14 w-14 place-items-center rounded-full bg-white/10 text-[hsl(98_32%_81%)]">
            <CheckCircle2 className="h-8 w-8" strokeWidth={1.7} />
          </span>
          <p className="relative mt-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-[hsl(98_32%_81%)]">
            GREEN NOOK · {pick("สลิปเติมเครดิต", "WALLET TOP-UP RECEIPT")}
          </p>
          <h1 className="relative mt-2 font-heading text-2xl font-semibold">
            {pick("เติมเครดิตสำเร็จ", "Top-up complete")}
          </h1>
          <p className="relative mt-1 text-[12px] text-white/70">
            {pick("เพิ่มเครดิตและโบนัสเข้ากระเป๋าเงินแล้ว", "Credit and bonus have been added to your wallet")}
          </p>
        </header>

        <div className="relative px-6 py-6 sm:px-8">
          <span className="absolute -left-2 top-[-9px] h-4 w-4 rounded-full border border-border/70 bg-background" />
          <span className="absolute -right-2 top-[-9px] h-4 w-4 rounded-full border border-border/70 bg-background" />
          <div className="border-b border-dashed border-border pb-4">
            <div className="flex items-start justify-between gap-4 text-[12px]">
              <span className="text-muted-foreground">{pick("เลขที่รายการ", "Transaction ID")}</span>
              <span className="max-w-[65%] break-all text-right font-mono text-[11px] font-medium">{receipt.transactionId}</span>
            </div>
            <div className="mt-3 flex items-start justify-between gap-4 text-[12px]">
              <span className="text-muted-foreground">{pick("วันที่และเวลา", "Date & time")}</span>
              <span className="text-right font-medium">{dateTime}</span>
            </div>
            <div className="mt-3 flex items-start justify-between gap-4 text-[12px]">
              <span className="text-muted-foreground">{pick("ช่องทางเติมเงิน", "Top-up method")}</span>
              <span className="text-right font-medium">{paymentLabel(receipt.paymentMethod, pick)}</span>
            </div>
          </div>

          <dl className="space-y-3 border-b border-dashed border-border py-4 text-[13px]">
            <div className="flex items-center justify-between gap-4">
              <dt className="text-muted-foreground">{pick("เครดิตที่เลือก", "Selected credit")}</dt>
              <dd className="font-medium">{formatPrice(receipt.amount, lang)}</dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-muted-foreground">{pick("โบนัสสมาชิก 5%", "5% member bonus")}</dt>
              <dd className="font-medium text-primary">+ {formatPrice(receipt.bonus, lang)}</dd>
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-border/60 pt-3 font-heading text-base font-semibold">
              <dt>{pick("เครดิตเข้ากระเป๋า", "Wallet credit")}</dt>
              <dd>{formatPrice(receipt.creditedAmount, lang)}</dd>
            </div>
          </dl>

          <div className="mt-4 flex items-center justify-between rounded-xl bg-secondary/45 px-4 py-3 text-[12px]">
            <span className="flex items-center gap-2 text-muted-foreground">
              <WalletCards className="h-4 w-4 text-primary" />
              {pick("ยอดเงินคงเหลือหลังเติม", "Balance after top-up")}
            </span>
            <span className="font-semibold">{formatPrice(receipt.balanceAfter, lang)}</span>
          </div>

          <div className="mt-3 rounded-xl border border-primary/15 bg-background px-4 py-3">
            <div className="flex items-center gap-2 text-[11px] font-medium">
              <FileCheck2 className="h-4 w-4 text-primary" />
              {pick("ยืนยันลายเซ็นแล้ว · ไม่เก็บภาพลายเซ็น", "Signature confirmed · image not stored")}
            </div>
          </div>

          <p className="mt-4 rounded-xl bg-amber-50 px-3 py-2.5 text-center text-[11px] leading-relaxed text-amber-900">
            {pick(
              "สลิปนี้เป็นหลักฐานรายการจำลองในเบราว์เซอร์ ไม่มีการโอนหรือตัดเงินจริง",
              "This is a browser-only demo receipt. No real transfer or charge was made."
            )}
          </p>

          <div className="mt-5 grid gap-2 sm:grid-cols-2">
            <button
              type="button"
              onClick={onBackToWallet}
              className="inline-flex h-11 items-center justify-center rounded-xl border border-border bg-background px-4 text-[13px] font-medium transition-colors hover:bg-secondary"
            >
              {pick("กลับไปกระเป๋าเงิน", "Back to wallet")}
            </button>
            <Link
              to="/account"
              className="inline-flex h-11 items-center justify-center rounded-xl bg-primary px-4 text-[13px] font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              {pick("ไปบัญชีของฉัน", "Go to my account")}
            </Link>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
