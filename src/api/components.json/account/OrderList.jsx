import { Link } from "@tanstack/react-router";
import { ArrowRight, Package, Truck } from "lucide-react";
import { formatPrice } from "@/data/products";
import { useLang } from "@/lib/i18n";

const STATUS = {
  รอยืนยันการชำระเงิน: { th: "รอยืนยันการชำระเงิน", en: "Awaiting payment", className: "bg-[hsl(44_80%_90%)] text-[hsl(36_70%_28%)]" },
  ยืนยันแล้ว: { th: "ยืนยันแล้ว", en: "Confirmed", className: "bg-[hsl(210_70%_92%)] text-[hsl(214_60%_30%)]" },
  รอชำระปลายทาง: { th: "รอชำระปลายทาง", en: "Pay on delivery", className: "bg-[hsl(44_80%_90%)] text-[hsl(36_70%_28%)]" },
  จัดส่งแล้ว: { th: "จัดส่งแล้ว", en: "Shipped", className: "bg-secondary text-primary" },
  ยกเลิก: { th: "ยกเลิก", en: "Cancelled", className: "bg-[hsl(8_60%_93%)] text-[hsl(8_60%_38%)]" },
};

export default function OrderList({ orders }) {
  const { lang, pick } = useLang();

  if (orders.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-border py-12 text-center">
        <Package className="mx-auto h-7 w-7 text-muted-foreground" strokeWidth={1.5} />
        <p className="mt-3 font-heading text-[15px] font-medium">
          {pick("ยังไม่มีคำสั่งซื้อในบัญชีนี้", "No orders in this account yet")}
        </p>
        <p className="mt-1 text-[13px] text-muted-foreground">
          {pick(
            "เมื่อคุณสั่งซื้อขณะเข้าสู่ระบบ คำสั่งซื้อจะแสดงที่นี่",
            "Orders placed while signed in will show up here."
          )}
        </p>
        <Link
          to="/shop"
          className="mt-5 inline-flex h-10 items-center rounded-xl bg-primary px-4 text-[13px] font-medium text-primary-foreground"
        >
          {pick("ไปเลือกสินค้า", "Browse the shop")}
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {orders.map((order) => {
        const status = STATUS[order.status] || { th: order.status, en: order.status, className: "bg-secondary text-foreground" };
        const date = new Date(order.created_date).toLocaleDateString(lang === "en" ? "en-GB" : "th-TH", {
          day: "numeric",
          month: "short",
          year: "numeric",
          timeZone: "Asia/Bangkok",
        });
        const itemCount = (order.items || []).reduce((sum, line) => sum + (line.qty || 0), 0);

        return (
          <div key={order.id} className="rounded-2xl border border-border/70 bg-card p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-heading text-[15px] font-medium">{order.order_number}</p>
                <p className="mt-0.5 text-[12px] text-muted-foreground">
                  {date} · {pick(`${itemCount} ชิ้น`, `${itemCount} items`)}
                </p>
              </div>
              <span className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${status.className}`}>
                {pick(status.th, status.en)}
              </span>
            </div>

            <ul className="mt-3 space-y-1 text-[13px] text-foreground/75">
              {(order.items || []).map((line) => (
                <li key={`${order.id}-${line.id}`}>
                  {line.name} × {line.qty}
                </li>
              ))}
            </ul>

            <div className="mt-3 flex items-center justify-between border-t border-border/60 pt-3">
              <span className="text-[12px] text-muted-foreground">
                {order.address} {order.province} {order.postal_code}
              </span>
              <span className="font-heading text-[14px] font-semibold">{formatPrice(order.total, lang)}</span>
            </div>
            {order.payment_method && (
              <p className="mt-2 text-[11px] text-muted-foreground">
                {pick("วิธีชำระเงิน", "Payment")}:{" "}
                {order.payment_method === "wallet"
                  ? pick("กระเป๋าเงินจำลอง", "Demo wallet")
                  : order.payment_method === "cod-demo"
                    ? pick("ชำระปลายทาง (จำลอง)", "Cash on delivery (demo)")
                    : pick("พร้อมเพย์ (จำลอง)", "PromptPay (demo)")}
              </p>
            )}
            {order.id && (
              <Link
                to="/order/$orderId"
                params={{ orderId: order.id }}
                className="mt-4 inline-flex h-10 items-center gap-2 rounded-xl bg-primary px-4 text-[12px] font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <Truck className="h-4 w-4" />
                {pick("ติดตามคำสั่งซื้อ", "Track order")}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        );
      })}
    </div>
  );
}