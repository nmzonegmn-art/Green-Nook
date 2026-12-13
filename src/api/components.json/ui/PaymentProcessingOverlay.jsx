import { LoaderCircle, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export default function PaymentProcessingOverlay({ paymentMethod, pick }) {
  const message =
    paymentMethod === "wallet"
      ? pick("กำลังตรวจสอบและตัดยอดจากกระเป๋าเงินจำลอง", "Checking and debiting the demo wallet")
      : paymentMethod === "cod-demo"
        ? pick("กำลังยืนยันคำสั่งซื้อแบบชำระปลายทาง", "Confirming your cash-on-delivery order")
        : pick("กำลังดำเนินการชำระเงินจำลอง", "Processing your demo payment");

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="payment-processing-title"
      className="fixed inset-0 z-[100] grid place-items-center bg-[hsl(141_24%_12%/0.55)] p-4 backdrop-blur-sm"
    >
      <motion.div
        initial={{ opacity: 0, y: 12, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className="w-full max-w-sm rounded-3xl border border-white/60 bg-card p-7 text-center shadow-[0_30px_90px_-35px_rgba(12,28,18,0.7)] sm:p-9"
      >
        <div className="relative mx-auto grid h-20 w-20 place-items-center">
          <span className="absolute inset-0 rounded-full border-[3px] border-primary/15" />
          <LoaderCircle className="h-14 w-14 animate-spin text-primary" strokeWidth={1.6} />
          <span className="absolute h-2.5 w-2.5 rounded-full bg-[hsl(54_85%_62%)] shadow-[0_0_16px_hsl(54_85%_62%/0.8)]" />
        </div>
        <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.22em] text-primary">
          GREEN NOOK · {pick("กำลังดำเนินการ", "PROCESSING")}
        </p>
        <h2 id="payment-processing-title" className="mt-2 font-heading text-xl font-semibold">
          {pick("กรุณารอสักครู่", "Please wait")}
        </h2>
        <p aria-live="polite" className="mt-2 min-h-10 text-[13px] leading-relaxed text-muted-foreground">
          {message}
        </p>
        <div className="mt-4 flex justify-center gap-1.5" aria-hidden="true">
          {[0, 1, 2].map((dot) => (
            <span
              key={dot}
              className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary/70"
              style={{ animationDelay: `${dot * 140}ms` }}
            />
          ))}
        </div>
        <p className="mt-5 flex items-center justify-center gap-1.5 rounded-xl bg-secondary/60 px-3 py-2 text-[10px] leading-relaxed text-foreground/70">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-primary" />
          {pick("โหมดเดโม · ไม่มีการเรียกเก็บเงินจริง", "Demo mode · no real payment is taken")}
        </p>
      </motion.div>
    </div>
  );
}
