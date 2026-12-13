import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CircleHelp,
  Clock3,
  CreditCard,
  MapPin,
  Package,
  PackageCheck,
  Printer,
  ShoppingCart,
  Truck,
  XCircle,
} from "lucide-react";
import { formatPrice, getProduct } from "@/data/products";
import { useAuth } from "@/lib/AuthContext";
import { useLang } from "@/lib/i18n";
import { getLocalOrders } from "@/lib/localStore";

export default function OrderTrackingPage({ orderId }) {
  const { lang, pick } = useLang();
  const { user } = useAuth();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    setLoading(true);
    setOrder(null);
    setLoadError(false);
    if (!user?.email) {
      setLoading(false);
      return;
    }

    try {
      const foundOrder = getLocalOrders(user.email).find((item) => item.id === orderId);
      setOrder(foundOrder || null);
    } catch {
      setLoadError(true);
    } finally {
      setLoading(false);
    }
  }, [orderId, user?.email]);

  if (loading) {
    return (
      <main className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-[13px] text-muted-foreground">{pick("กำลังโหลดคำสั่งซื้อ...", "Loading your order...")}</p>
      </main>
    );
  }

  if (loadError || !order) {
    return (
      <main className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <section className="rounded-3xl border border-border/70 bg-card p-7 text-center shadow-sm sm:p-10">
          <Package className="mx-auto h-9 w-9 text-muted-foreground" strokeWidth={1.5} />
          <h1 className="mt-4 font-heading text-xl font-semibold">
            {loadError
              ? pick("โหลดข้อมูลคำสั่งซื้อไม่สำเร็จ", "Could not load this order")
              : pick("ไม่พบคำสั่งซื้อนี้", "Order not found")}
          </h1>
          <p className="mt-2 text-[13px] text-muted-foreground">
            {loadError
              ? pick("ลองโหลดหน้าอีกครั้ง หรือติดต่อเราเพื่อขอความช่วยเหลือ", "Please reload the page or contact us for help.")
              : pick("คำสั่งซื้อนี้อาจไม่มีอยู่หรือไม่ได้อยู่ในบัญชีของคุณ", "This order may not exist or may not belong to your account.")}
          </p>
          <Link
            to="/account"
            className="mt-6 inline-flex h-10 items-center gap-2 rounded-xl bg-primary px-4 text-[13px] font-medium text-primary-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            {pick("กลับไปคำสั่งซื้อของฉัน", "Back to my orders")}
          </Link>
        </section>
      </main>
    );
  }

  const createdDate = formatDate(order.created_date, lang);
  const status = getOrderStatus(order.status, pick);
  const payment = getPaymentDetails(order, pick);
  const steps = getJourneySteps(pick, order.status);
  const activeStep = getActiveStep(order.status);
  const shippingAddress = [order.address, order.province, order.postal_code].filter(Boolean).join(" ");

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/account"
          className="inline-flex items-center gap-2 text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          {pick("กลับไปบัญชีของฉัน", "Back to my account")}
        </Link>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex h-9 items-center gap-2 rounded-xl border border-border bg-card px-3 text-[12px] font-medium transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <Printer className="h-4 w-4" />
          {pick("พิมพ์รายละเอียด", "Print details")}
        </button>
      </div>

      <div className="space-y-4 rounded-[1.75rem] bg-muted/65 p-3 sm:p-5">
        <header className="flex flex-col gap-5 rounded-2xl bg-card p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="min-w-0">
            <p className="eyebrow">{pick("GREEN NOOK · ติดตามคำสั่งซื้อ", "GREEN NOOK · ORDER TRACKING")}</p>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <h1 className="font-heading text-xl font-semibold sm:text-2xl">
                {pick("คำสั่งซื้อ", "Order")} {order.order_number}
              </h1>
              <span className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${status.className}`}>
                {status.label}
              </span>
            </div>
            <p className="mt-1.5 text-[12px] text-muted-foreground">
              {pick("สั่งซื้อเมื่อ", "Placed")} {createdDate}
            </p>
          </div>
          <div className="shrink-0 sm:text-right">
            <p className="text-[11px] font-medium text-muted-foreground">{pick("ยอดรวม", "Order total")}</p>
            <p className="mt-0.5 font-heading text-2xl font-semibold tracking-tight">{formatPrice(order.total, lang)}</p>
          </div>
        </header>

        {order.status === "ยกเลิก" ? (
          <section className="flex gap-3 rounded-2xl border border-destructive/20 bg-destructive/5 p-5" role="status">
            <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-destructive" />
            <div>
              <h2 className="text-[14px] font-semibold">{pick("คำสั่งซื้อนี้ถูกยกเลิกแล้ว", "This order was cancelled")}</h2>
              <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">
                {pick("หากต้องการสอบถามรายละเอียด โปรดติดต่อทีมงาน Green Nook", "Contact Green Nook support if you have questions about this order.")}
              </p>
            </div>
          </section>
        ) : (
          <JourneyTimeline steps={steps} activeStep={activeStep} createdDate={createdDate} pick={pick} />
        )}

        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_18rem]">
          <section className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <InfoCard
                icon={MapPin}
                title={pick("จัดส่งถึง", "Ship to")}
                primary={order.customer_name}
                secondary={order.phone}
                detail={shippingAddress || pick("ไม่มีที่อยู่จัดส่ง", "No shipping address")}
              />
              <InfoCard
                icon={CreditCard}
                title={pick("การชำระเงิน", "Payment")}
                primary={payment.label}
                secondary={payment.status}
                detail={payment.note}
              />
            </div>

            <section className="rounded-2xl bg-card p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-medium text-muted-foreground">{pick("รายละเอียดคำสั่งซื้อ", "ORDER DETAILS")}</p>
                  <h2 className="mt-1 font-heading text-base font-semibold">
                    {order.items.length === 1
                      ? pick("1 รายการ", "1 item")
                      : pick(`${order.items.length} รายการ`, `${order.items.length} items`)}
                  </h2>
                </div>
                <Package className="h-5 w-5 text-primary" strokeWidth={1.7} />
              </div>

              <ul className="mt-5 space-y-4">
                {order.items.map((item) => {
                  const product = getProduct(item.id);
                  const title = lang === "en" ? product?.nameEn : product?.nameTh;
                  return (
                    <li key={`${order.id}-${item.id}`} className="flex items-center gap-3">
                      <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-secondary/60">
                        {product?.images?.[0] ? (
                          <img src={product.images[0]} alt={title || item.name} className="h-full w-full object-cover" />
                        ) : (
                          <div className="grid h-full place-items-center text-primary"><Package className="h-5 w-5" /></div>
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[13px] font-medium">{title || item.name}</p>
                        <p className="mt-0.5 text-[11px] text-muted-foreground">
                          {pick("จำนวน", "Qty")} {item.qty} × {formatPrice(item.price, lang)}
                        </p>
                      </div>
                      <p className="shrink-0 text-[13px] font-semibold">{formatPrice(item.price * item.qty, lang)}</p>
                    </li>
                  );
                })}
              </ul>

              <dl className="mt-5 space-y-2.5 border-t border-border/70 pt-4 text-[12px]">
                <PriceRow label={pick("ยอดสินค้า", "Subtotal")} value={formatPrice(order.subtotal, lang)} />
                {order.discount > 0 && (
                  <PriceRow
                    label={order.discount_code ? `${pick("ส่วนลด", "Discount")} · ${order.discount_code}` : pick("ส่วนลด", "Discount")}
                    value={`−${formatPrice(order.discount, lang)}`}
                    valueClass="text-primary"
                  />
                )}
                <PriceRow
                  label={pick("ค่าจัดส่ง", "Shipping")}
                  value={order.shipping === 0 ? pick("ฟรี", "Free") : formatPrice(order.shipping, lang)}
                />
                <PriceRow label={pick("ยอดสุทธิ", "Total")} value={formatPrice(order.total, lang)} total />
              </dl>
            </section>
          </section>

          <aside className="space-y-4">
            <section className="rounded-2xl bg-card p-5">
              <p className="text-[11px] font-medium text-muted-foreground">{pick("ขั้นตอนถัดไป", "NEXT STEP")}</p>
              <h2 className="mt-2 font-heading text-[15px] font-semibold">
                {getNextStepLabel(order.status, pick)}
              </h2>
              <p className="mt-1.5 text-[12px] leading-relaxed text-muted-foreground">
                {pick(
                  "นี่คือระบบติดตามคำสั่งซื้อเดโม ยังไม่มีข้อมูลบริษัทขนส่งหรือเลขพัสดุจริง",
                  "This demo tracker has no live carrier updates or real tracking number."
                )}
              </p>
              <Link
                to="/contact"
                className="mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-border px-3 text-[12px] font-medium transition-colors hover:bg-secondary"
              >
                <CircleHelp className="h-4 w-4" />
                {pick("ติดต่อเรา", "Contact support")}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </section>

            <section className="rounded-2xl border border-primary/15 bg-secondary/35 p-5">
              <div className="flex items-center gap-2 text-primary">
                <Check className="h-4 w-4" />
                <p className="text-[11px] font-semibold">{pick("ข้อมูลในบัญชีนี้ปลอดภัย", "ACCOUNT-ONLY ORDER")}</p>
              </div>
              <p className="mt-2 text-[12px] leading-relaxed text-muted-foreground">
                {pick(
                  "แสดงเฉพาะคำสั่งซื้อที่ผูกกับบัญชีที่เข้าสู่ระบบ",
                  "Only orders belonging to the signed-in account are shown."
                )}
              </p>
            </section>
          </aside>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 px-1 py-1">
          <Link
            to="/account"
            className="inline-flex items-center gap-2 text-[12px] font-medium text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            {pick("คำสั่งซื้อทั้งหมด", "All orders")}
          </Link>
          <Link
            to="/shop"
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-primary px-4 text-[12px] font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {pick("เลือกต้นไม้เพิ่ม", "Continue shopping")}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </main>
  );
}

function JourneyTimeline({ steps, activeStep, createdDate, pick }) {
  return (
    <section className="rounded-2xl bg-card p-5 sm:p-6" aria-label={pick("ความคืบหน้าคำสั่งซื้อ", "Order progress")}>
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-medium text-muted-foreground">{pick("สถานะการจัดส่ง", "ORDER JOURNEY")}</p>
          <h2 className="mt-1 font-heading text-base font-semibold">{pick("ความคืบหน้าคำสั่งซื้อ", "Your order progress")}</h2>
        </div>
        <Truck className="h-5 w-5 text-primary" strokeWidth={1.7} />
      </div>

      <ol className="hidden items-start md:flex">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const complete = index < activeStep;
          const current = index === activeStep;
          return (
            <li key={step.key} aria-current={current ? "step" : undefined} className="flex min-w-0 flex-1 flex-col items-center text-center">
              <div className="flex w-full items-center">
                <span className={`h-px flex-1 ${index === 0 ? "bg-transparent" : complete ? "bg-primary" : "bg-border"}`} />
                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${complete ? "bg-primary text-primary-foreground" : current ? "bg-primary/10 text-primary ring-1 ring-primary/30" : "bg-secondary text-muted-foreground"}`}>
                  <Icon className="h-4 w-4" />
                </span>
                <span className={`h-px flex-1 ${index === steps.length - 1 ? "bg-transparent" : index < activeStep ? "bg-primary" : "bg-border"}`} />
              </div>
              <p className={`mt-3 px-1 text-[11px] font-medium ${current ? "text-primary" : ""}`}>{step.label}</p>
              <p className="mt-1 px-1 text-[10px] text-muted-foreground">
                {index === 0
                  ? createdDate
                  : complete
                    ? pick("เสร็จแล้ว", "Completed")
                    : current
                      ? pick("สถานะปัจจุบัน", "Current status")
                      : pick("รออัปเดต", "Awaiting update")}
              </p>
            </li>
          );
        })}
      </ol>

      <ol className="flex flex-col md:hidden">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const complete = index < activeStep;
          const current = index === activeStep;
          return (
            <li key={step.key} aria-current={current ? "step" : undefined} className="flex gap-3">
              <div className="flex flex-col items-center">
                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${complete ? "bg-primary text-primary-foreground" : current ? "bg-primary/10 text-primary ring-1 ring-primary/30" : "bg-secondary text-muted-foreground"}`}>
                  <Icon className="h-4 w-4" />
                </span>
                {index < steps.length - 1 && <span className={`my-1 min-h-5 w-px flex-1 ${index < activeStep ? "bg-primary" : "bg-border"}`} />}
              </div>
              <div className="pb-5">
                <p className={`text-[12px] font-medium ${current ? "text-primary" : ""}`}>{step.label}</p>
                <p className="mt-0.5 text-[10px] text-muted-foreground">
                  {index === 0
                    ? createdDate
                    : complete
                      ? pick("เสร็จแล้ว", "Completed")
                      : current
                        ? pick("สถานะปัจจุบัน", "Current status")
                        : pick("รออัปเดต", "Awaiting update")}
                </p>
              </div>
            </li>
          );
        })}
      </ol>

      <p className="mt-1 flex items-start gap-2 rounded-xl bg-secondary/35 px-3 py-2.5 text-[11px] leading-relaxed text-muted-foreground">
        <Clock3 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
        {pick("ข้อมูลสถานะมาจากรายการเดโมในเบราว์เซอร์ ไม่ใช่การติดตามพัสดุแบบเรียลไทม์", "Status is based on this browser's demo order data, not live parcel tracking.")}
      </p>
    </section>
  );
}

function InfoCard({ icon: Icon, title, primary, secondary, detail }) {
  return (
    <section className="rounded-2xl bg-card p-5">
      <div className="flex items-center gap-2 text-muted-foreground">
        <Icon className="h-4 w-4 text-primary" strokeWidth={1.7} />
        <h2 className="text-[12px] font-medium">{title}</h2>
      </div>
      <p className="mt-3 text-[13px] font-semibold">{primary || "—"}</p>
      {secondary && <p className="mt-0.5 text-[11px] text-muted-foreground">{secondary}</p>}
      <p className="mt-1.5 text-[11px] leading-relaxed text-muted-foreground">{detail}</p>
    </section>
  );
}

function PriceRow({ label, value, valueClass = "", total = false }) {
  return (
    <div className={`flex items-center justify-between gap-3 ${total ? "border-t border-border/70 pt-3 font-heading text-[14px] font-semibold text-foreground" : ""}`}>
      <dt className={total ? "" : "text-muted-foreground"}>{label}</dt>
      <dd className={`shrink-0 font-medium ${valueClass}`}>{value}</dd>
    </div>
  );
}

function formatDate(value, lang) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleString(lang === "en" ? "en-GB" : "th-TH", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Bangkok",
  });
}

function getOrderStatus(status, pick) {
  const map = {
    รอยืนยันการชำระเงิน: {
      label: pick("รอยืนยันการชำระเงิน", "Awaiting payment"),
      className: "bg-[hsl(44_80%_90%)] text-[hsl(36_70%_28%)]",
    },
    ยืนยันแล้ว: {
      label: pick("ยืนยันแล้ว", "Confirmed"),
      className: "bg-[hsl(210_70%_92%)] text-[hsl(214_60%_30%)]",
    },
    รอชำระปลายทาง: {
      label: pick("ชำระเมื่อรับสินค้า", "Pay on delivery"),
      className: "bg-[hsl(44_80%_90%)] text-[hsl(36_70%_28%)]",
    },
    จัดส่งแล้ว: {
      label: pick("จัดส่งแล้ว", "Shipped"),
      className: "bg-secondary text-primary",
    },
    ส่งสำเร็จ: {
      label: pick("ส่งสำเร็จ", "Delivered"),
      className: "bg-primary/10 text-primary",
    },
    ยกเลิก: {
      label: pick("ยกเลิก", "Cancelled"),
      className: "bg-[hsl(8_60%_93%)] text-[hsl(8_60%_38%)]",
    },
  };
  return map[status] || {
    label: status || pick("ไม่ระบุสถานะ", "Unknown status"),
    className: "bg-secondary text-foreground",
  };
}

function getPaymentDetails(order, pick) {
  if (order.payment_method === "wallet") {
    return {
      label: pick("กระเป๋าเงินจำลอง", "Demo wallet"),
      status: pick("ชำระแล้วในระบบเดโม", "Paid in demo"),
      note: pick("ไม่มีการตัดเงินจริง", "No real payment was taken."),
    };
  }
  if (order.payment_method === "cod-demo") {
    return {
      label: pick("ชำระปลายทาง", "Cash on delivery"),
      status: pick("ชำระเมื่อรับสินค้า", "Due on delivery"),
      note: pick("เป็นวิธีชำระเงินจำลอง", "This is a simulated payment method."),
    };
  }
  if (order.payment_method === "promptpay-demo") {
    return {
      label: pick("พร้อมเพย์ (จำลอง)", "PromptPay (demo)"),
      status: pick("รอยืนยันการชำระเงิน", "Awaiting payment confirmation"),
      note: pick("ไม่มีการโอนเงินจริง", "No real transfer was made."),
    };
  }
  return {
    label: order.payment_method || pick("ไม่ระบุ", "Not specified"),
    status: pick("ไม่มีข้อมูลสถานะการชำระ", "Payment status unavailable"),
    note: "",
  };
}

function getJourneySteps(pick, status) {
  return [
    { key: "placed", label: pick("รับคำสั่งซื้อ", "Order placed"), icon: ShoppingCart },
    {
      key: "confirmed",
      label: status === "รอยืนยันการชำระเงิน"
        ? pick("รอยืนยันการชำระเงิน", "Payment pending")
        : pick("ยืนยันคำสั่งซื้อ", "Order confirmed"),
      icon: CreditCard,
    },
    { key: "preparing", label: pick("กำลังเตรียมสินค้า", "Preparing order"), icon: Package },
    { key: "shipped", label: pick("จัดส่งแล้ว", "Shipped"), icon: Truck },
    { key: "delivered", label: pick("ส่งสำเร็จ", "Delivered"), icon: PackageCheck },
  ];
}

function getActiveStep(status) {
  if (status === "จัดส่งแล้ว") return 3;
  if (status === "ส่งสำเร็จ") return 4;
  return 1;
}

function getNextStepLabel(status, pick) {
  if (status === "รอยืนยันการชำระเงิน") return pick("รอการยืนยันการชำระเงิน", "Waiting for payment confirmation");
  if (status === "จัดส่งแล้ว") return pick("รอรับสินค้า", "Your order is on its way");
  if (status === "ส่งสำเร็จ") return pick("คำสั่งซื้อจัดส่งสำเร็จแล้ว", "Order delivered");
  if (status === "ยกเลิก") return pick("ไม่มีขั้นตอนถัดไป", "No next step");
  return pick("รออัปเดตการจัดเตรียมสินค้า", "Waiting for a fulfillment update");
}

