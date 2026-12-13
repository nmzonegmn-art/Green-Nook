import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { CheckCircle2, FileCheck2, WalletCards } from "lucide-react";
import { formatPrice } from "@/data/products";

const paymentLabel = (method, pick) => {
  if (method === "wallet") return pick("กระเป๋าเงินจำลอง", "Demo wallet");
  if (method === "cod-demo") return pick("ชำระปลายทาง (จำลอง)", "Cash on delivery (demo)");
  if (method === "promptpay-demo") return pick("พร้อมเพย์ (จำลอง)", "PromptPay (demo)");
  return method || pick("ไม่ระบุ", "Not specified");
};

export default function OrderConfirmationCard({ result, lang, pick, isAuthenticated }) {
  const dateTime = result.createdDate
    ? new Date(result.createdDate).toLocaleString(lang === "en" ? "en-GB" : "th-TH", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "Asia/Bangkok",
      })
    : "—";

  const details = [
    { label: pick("เลขที่คำสั่งซื้อ", "Order ID"), value: result.orderNumber },
    { label: pick("วิธีชำระเงิน", "Payment method"), value: paymentLabel(result.paymentMethod, pick) },
    { label: pick("วันที่และเวลา", "Date & time"), value: dateTime },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      aria-live="polite"
      className="mx-auto w-full max-w-xl rounded-[1.5rem] border border-border/70 bg-card p-6 shadow-[0_24px_70px_-42px_rgba(38,55,32,0.55)] sm:p-8"
    >
      <div className="flex flex-col items-center text-center">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-secondary text-primary">
          <CheckCircle2 className="h-8 w-8" strokeWidth={1.7} />
        </span>
        <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
          GREEN NOOK · {pick("ยืนยันรายการ", "ORDER CONFIRMED")}
        </p>
        <h1 className="mt-2 font-heading text-2xl font-semibold leading-tight sm:text-3xl">
          {pick("ได้รับคำสั่งซื้อแล้ว", "Your order is confirmed")}
        </h1>
        <p className="mt-2 text-[13px] text-muted-foreground">
          {pick("ขอบคุณที่เลือกเติมสีเขียวให้บ้านของคุณ", "Thanks for bringing a little more green home.")}
        </p>
      </div>

      <dl className="mt-6 space-y-3 rounded-xl bg-secondary/30 p-4">
        {details.map((item) => (
          <div key={item.label} className="flex items-start justify-between gap-4 border-b border-border/60 pb-3 last:border-0 last:pb-0">
            <dt className="text-[12px] text-muted-foreground">{item.label}</dt>
            <dd className="text-right text-[12px] font-medium">{item.value}</dd>
          </div>
        ))}
        <div className="flex items-center justify-between border-t border-border/70 pt-3 font-heading text-base font-semibold">
          <dt>{pick("ยอดรวมสุทธิ", "Total")}</dt>
          <dd>{formatPrice(result.total, lang)}</dd>
        </div>
      </dl>

      <div className="mt-4 rounded-xl border border-primary/15 bg-background px-4 py-3">
        <div className="flex items-center gap-2 text-[12px] font-medium text-foreground">
          <FileCheck2 className="h-4 w-4 text-primary" />
          {pick("ได้รับลายเซ็นยืนยันรายการแล้ว", "Signature confirmation received")}
        </div>
        <p className="mt-1.5 pl-6 text-[11px] leading-relaxed text-muted-foreground">
          {pick(
            "บันทึกเฉพาะสถานะยืนยัน ไม่ได้จัดเก็บภาพลายเซ็น",
            "Only the confirmation status is saved; the signature image is not stored."
          )}
        </p>
      </div>

      {result.walletBalance !== null && result.walletBalance !== undefined && (
        <div className="mt-3 flex items-center justify-between rounded-xl border border-border/70 px-4 py-3 text-[12px]">
          <span className="flex items-center gap-2 text-muted-foreground">
            <WalletCards className="h-4 w-4" />
            {pick("ยอดกระเป๋าเงินคงเหลือ", "Wallet balance")}
          </span>
          <span className="font-semibold">{formatPrice(result.walletBalance, lang)}</span>
        </div>
      )}

      <p className="mt-4 rounded-xl bg-amber-50 px-3 py-2.5 text-center text-[11px] leading-relaxed text-amber-900">
        {pick(
          "รายการนี้เป็นเดโมในเบราว์เซอร์ ไม่มีการเรียกเก็บเงินจริง",
          "This is a browser-only demo. No real payment was processed."
        )}
      </p>

      <div className="mt-5 grid gap-2 sm:grid-cols-2">
        {isAuthenticated && (
          <Link
            to="/account"
            className="inline-flex h-11 items-center justify-center rounded-xl border border-border bg-background px-4 text-[13px] font-medium transition-colors hover:bg-secondary"
          >
            {pick("ไปบัญชีของฉัน", "Go to my account")}
          </Link>
        )}
        <Link
          to="/shop"
          className="inline-flex h-11 items-center justify-center rounded-xl bg-primary px-4 text-[13px] font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          {pick("เลือกสินค้าต่อ", "Continue shopping")}
        </Link>
      </div>
    </motion.section>
  );
}
