import { useEffect, useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowUpRight,
  Crown,
  LayoutDashboard,
  LogOut,
  Mail,
  MapPin,
  Package,
  Plus,
  ShieldCheck,
  User,
  WalletCards,
} from "lucide-react";
import { Area, AreaChart, CartesianGrid, Cell, Pie, PieChart, XAxis, YAxis } from "recharts";
import { useAuth } from "@/lib/AuthContext";
import { useLang } from "@/lib/i18n";
import { formatPrice } from "@/data/products";
import { ChartContainer, ChartTooltip } from "@/components/ui/chart";
import {
  deleteLocalAddress,
  getLocalAddresses,
  getLocalMembership,
  getLocalOrders,
  getLocalWallet,
  cancelLocalMembership,
  saveLocalAddress,
  setLocalDefaultAddress,
} from "@/lib/localStore";
import AddressCard from "@/components/account/AddressCard";
import AddressForm from "@/components/account/AddressForm";
import OrderList from "@/components/account/OrderList";
import { toast } from "sonner";

export const Route = createFileRoute("/_authed/account")({
  head: () => ({
    meta: [{ title: "บัญชีของฉัน — Green Nook" }],
  }),
  component: AccountPage,
});

function AccountPage() {
  const { lang, pick } = useLang();
  const { user, logout } = useAuth();
  const [addresses, setAddresses] = useState([]);
  const [orders, setOrders] = useState([]);
  const [wallet, setWallet] = useState({ balance: 0, transactions: [] });
  const [membership, setMembership] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [editor, setEditor] = useState(null);

  const load = async () => {
    if (!user?.email) return;
    setAddresses(getLocalAddresses(user.email));
    setOrders(getLocalOrders(user.email));
    setWallet(getLocalWallet(user.email));
    setMembership(getLocalMembership(user.email));
    setLoading(false);
  };

  useEffect(() => {
    if (user?.email) load();
  }, [user?.email]);

  const save = async (data) => {
    setBusy(true);
    try {
      saveLocalAddress(user.email, {
        ...data,
        id: editor?.id,
        is_default: editor?.is_default ?? addresses.length === 0,
      });
      setEditor(null);
      await load();
      toast.success(pick("บันทึกที่อยู่แล้ว", "Address saved"));
    } catch {
      toast.error(pick("บันทึกไม่สำเร็จ ลองอีกครั้ง", "Could not save. Please try again."));
    } finally {
      setBusy(false);
    }
  };

  const remove = async (address) => {
    if (!window.confirm(pick("ลบที่อยู่นี้ใช่ไหม", "Delete this address?"))) return;
    setBusy(true);
    try {
      deleteLocalAddress(user.email, address.id);
      await load();
      toast.success(pick("ลบที่อยู่แล้ว", "Address deleted"));
    } catch {
      toast.error(pick("ลบไม่สำเร็จ ลองอีกครั้ง", "Could not delete. Please try again."));
    } finally {
      setBusy(false);
    }
  };

  const makeDefault = async (address) => {
    setBusy(true);
    try {
      setLocalDefaultAddress(user.email, address.id);
      await load();
    } catch {
      toast.error(pick("ตั้งค่าเริ่มต้นไม่สำเร็จ", "Could not set the default address"));
    } finally {
      setBusy(false);
    }
  };

  const cancelMembership = () => {
    if (!window.confirm(pick("ยกเลิกแพ็กเกจสมาชิกนี้ใช่ไหม", "Cancel this membership plan?"))) return;
    cancelLocalMembership(user.email);
    setMembership(null);
    toast.success(pick("ยกเลิกแพ็กเกจสมาชิกแล้ว", "Membership cancelled"));
  };

  const defaultAddress = addresses.find((address) => address.is_default);
  const monthlyOrderData = useMemo(() => {
    const now = new Date();
    const months = Array.from(
      { length: 6 },
      (_, index) => new Date(now.getFullYear(), now.getMonth() - 5 + index, 1),
    );
    const counts = new Map();

    orders.forEach((order) => {
      const date = new Date(order.created_date);
      if (Number.isNaN(date.getTime())) return;
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
      counts.set(key, (counts.get(key) || 0) + 1);
    });

    return months.map((date) => {
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
      return {
        month: date.toLocaleDateString(lang === "en" ? "en-US" : "th-TH", { month: "short" }),
        orders: counts.get(key) || 0,
      };
    });
  }, [lang, orders]);
  const orderStatusData = useMemo(() => {
    const definitions = [
      {
        value: "รอยืนยันการชำระเงิน",
        th: "รอยืนยันการชำระเงิน",
        en: "Awaiting payment",
        color: "hsl(var(--accent))",
      },
      { value: "ยืนยันแล้ว", th: "ยืนยันแล้ว", en: "Confirmed", color: "hsl(205 48% 63%)" },
      { value: "รอชำระปลายทาง", th: "รอชำระปลายทาง", en: "Pay on delivery", color: "hsl(44 72% 62%)" },
      { value: "จัดส่งแล้ว", th: "จัดส่งแล้ว", en: "Shipped", color: "hsl(var(--primary))" },
      { value: "ยกเลิก", th: "ยกเลิก", en: "Cancelled", color: "hsl(var(--destructive))" },
    ];
    const counts = new Map();

    orders.forEach((order) => {
      const status = order.status || pick("ไม่ระบุสถานะ", "Unknown status");
      counts.set(status, (counts.get(status) || 0) + 1);
    });

    return Array.from(counts, ([status, count], index) => {
      const definition = definitions.find((item) => item.value === status);
      return {
        key: status,
        label: definition ? pick(definition.th, definition.en) : status,
        count,
        color: definition?.color || `hsl(${(index * 67 + 24) % 360} 28% 58%)`,
      };
    });
  }, [orders, pick]);
  const accountSections = [
    { id: "account-overview", label: pick("ภาพรวม", "Overview"), icon: LayoutDashboard },
    { id: "account-membership", label: pick("แพ็กเกจสมาชิก", "Membership"), icon: Crown },
    { id: "account-analytics", label: pick("สถิติคำสั่งซื้อ", "Order analytics"), icon: Activity },
    { id: "account-addresses", label: pick("ที่อยู่จัดส่ง", "Addresses"), icon: MapPin },
    { id: "account-orders", label: pick("คำสั่งซื้อ", "Orders"), icon: Package },
  ];

  return (
    <div className="container-page py-8 sm:py-12">
      <header className="relative isolate overflow-hidden rounded-[1.75rem] border border-[hsl(98_24%_42%/0.25)] bg-[linear-gradient(130deg,hsl(141_24%_18%),hsl(141_18%_25%)_58%,hsl(98_24%_31%))] px-6 py-8 text-[hsl(54_30%_94%)] shadow-[0_24px_70px_-44px_hsl(141_30%_10%/0.75)] sm:px-9 sm:py-10">
        <span className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full border border-white/10 shadow-[inset_0_0_0_2rem_rgba(255,255,255,0.025),inset_0_0_0_4rem_rgba(255,255,255,0.02)]" />
        <span className="pointer-events-none absolute -bottom-36 right-28 h-64 w-64 rounded-full border border-white/[0.07]" />
        <div className="relative z-[1] flex flex-col justify-between gap-7 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[hsl(98_32%_81%)]">
              GREEN NOOK <span className="mx-1.5 text-white/35">/</span> {pick("พื้นที่ของคุณ", "YOUR SPACE")}
            </p>
            <h1 className="mt-4 font-heading text-3xl font-semibold leading-tight sm:text-4xl">
              {pick("สวัสดีค่ะ", "Welcome back")}
              {user?.full_name ? ` ${user.full_name}` : ""}
            </h1>
            <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-white/75 sm:text-[15px]">
              {pick(
                "ดูแลข้อมูลส่วนตัว ที่อยู่จัดส่ง และคำสั่งซื้อทั้งหมดได้จากที่เดียว",
                "Your profile, delivery addresses and orders, all together in one place."
              )}
            </p>
          </div>
          <div className="flex w-fit items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.08] px-4 py-3 backdrop-blur-md">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[hsl(98_29%_87%/0.16)] text-[hsl(98_29%_87%)]">
              <ShieldCheck className="h-5 w-5" strokeWidth={1.6} />
            </span>
            <span>
              <span className="block text-[12px] font-medium">{pick("โปรไฟล์ในเครื่องนี้", "Local profile")}</span>
              <span className="mt-0.5 block text-[11px] text-white/60">
                {pick("ข้อมูลอยู่ในเบราว์เซอร์นี้", "Saved in this browser")}
              </span>
            </span>
          </div>
        </div>
      </header>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[235px_minmax(0,1fr)]">
        <aside className="h-fit rounded-[1.4rem] border border-border/70 bg-card p-4 shadow-[0_16px_45px_-36px_rgba(38,55,32,0.5)] lg:sticky lg:top-24">
          <div className="flex items-center gap-3 rounded-xl bg-secondary/55 p-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary text-base font-semibold text-primary-foreground">
              {(user?.full_name || user?.email || "G").trim().charAt(0).toUpperCase()}
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[13px] font-semibold">
                {user?.full_name || pick("สมาชิก Green Nook", "Green Nook member")}
              </span>
              <span className="mt-0.5 block truncate text-[11px] text-muted-foreground">{user?.email}</span>
            </span>
          </div>

          <p className="mb-2 mt-5 px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            {pick("จัดการบัญชี", "ACCOUNT")}
          </p>
          <nav aria-label={pick("เมนูบัญชี", "Account navigation")} className="space-y-1">
            {accountSections.map(({ id, label, icon: Icon }) => (
              <a
                key={id}
                href={`#${id}`}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] text-foreground/75 transition-colors hover:bg-secondary/70 hover:text-foreground"
              >
                <Icon className="h-4 w-4 text-primary/80" strokeWidth={1.7} />
                {label}
                <ArrowUpRight className="ml-auto h-3.5 w-3.5 opacity-35" />
              </a>
            ))}
            <Link
              to="/wallet"
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] text-foreground/75 transition-colors hover:bg-secondary/70 hover:text-foreground"
            >
              <WalletCards className="h-4 w-4 text-primary/80" strokeWidth={1.7} />
              {pick("บัญชีเงินฝากและโปรโมชัน", "Wallet & member offers")}
              <ArrowUpRight className="ml-auto h-3.5 w-3.5 opacity-35" />
            </Link>
          </nav>

          <div className="mt-5 rounded-xl border border-border/60 bg-background/70 p-3">
            <div className="flex items-center gap-2 text-[11px] font-medium text-foreground/80">
              <Mail className="h-3.5 w-3.5 text-primary" strokeWidth={1.7} />
              {pick("อีเมลที่ใช้เข้าสู่ระบบ", "Signed-in email")}
            </div>
            <p className="mt-1.5 break-all pl-[22px] text-[11px] leading-relaxed text-muted-foreground">
              {user?.email}
            </p>
          </div>

          <button
            type="button"
            onClick={logout}
            className="mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-border/70 bg-card text-[12px] font-medium text-muted-foreground transition-colors hover:border-destructive/30 hover:bg-destructive/5 hover:text-destructive"
          >
            <LogOut className="h-4 w-4" strokeWidth={1.7} /> {pick("ออกจากระบบ", "Sign out")}
          </button>
        </aside>

        <main className="min-w-0">
          <section id="account-overview" className="scroll-mt-24">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="eyebrow">{pick("สรุปบัญชี", "YOUR ACCOUNT")}</p>
                <h2 className="mt-1 font-heading text-xl font-semibold">{pick("ภาพรวม", "Overview")}</h2>
              </div>
              <span className="text-[11px] text-muted-foreground">
                {pick("ข้อมูลของบัญชีนี้เท่านั้น", "Private to this account")}
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              <AccountStat
                icon={Package}
                label={pick("คำสั่งซื้อ", "Orders")}
                value={loading ? "—" : orders.length}
                detail={pick("ประวัติการสั่งซื้อทั้งหมด", "Your complete order history")}
              />
              <AccountStat
                icon={MapPin}
                label={pick("ที่อยู่จัดส่ง", "Saved addresses")}
                value={loading ? "—" : addresses.length}
                detail={pick("จัดการจุดหมายปลายทาง", "Manage your delivery destinations")}
              />
              <AccountStat
                icon={ShieldCheck}
                label={pick("ที่อยู่หลัก", "Default address")}
                value={
                  loading
                    ? "—"
                    : defaultAddress
                      ? defaultAddress.label || defaultAddress.recipient_name
                      : pick("ยังไม่ได้ตั้ง", "Not set")
                }
                detail={
                  defaultAddress
                    ? pick("พร้อมใช้ตอนสั่งซื้อครั้งหน้า", "Ready for your next order")
                    : pick("เพิ่มที่อยู่เพื่อชำระเงินได้เร็วขึ้น", "Add an address for faster checkout")
                }
              />
            </div>

            <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              <div data-glow-card className="flex min-w-0 items-center gap-3 rounded-2xl border border-border/70 bg-card p-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-secondary/70 text-primary">
                  <User className="h-4.5 w-4.5" strokeWidth={1.7} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] text-muted-foreground">{pick("ชื่อในบัญชี", "Account name")}</span>
                  <span className="mt-0.5 block truncate text-[13px] font-medium">
                    {user?.full_name || pick("ยังไม่ได้ระบุ", "Not provided")}
                  </span>
                </span>
              </div>
              <div data-glow-card className="flex min-w-0 items-center gap-3 rounded-2xl border border-border/70 bg-card p-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-secondary/70 text-primary">
                  <Mail className="h-4.5 w-4.5" strokeWidth={1.7} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] text-muted-foreground">{pick("อีเมล", "Email address")}</span>
                  <span className="mt-0.5 block truncate text-[13px] font-medium">{user?.email}</span>
                </span>
              </div>
              <Link
                to="/wallet"
                data-glow-card
                className="group flex min-w-0 items-center gap-3 rounded-2xl border border-primary/25 bg-[linear-gradient(115deg,hsl(98_35%_95%),hsl(54_40%_98%))] p-4 transition-shadow hover:shadow-[0_12px_30px_-20px_hsl(var(--primary))]"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
                  <WalletCards className="h-4.5 w-4.5" strokeWidth={1.7} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[11px] text-muted-foreground">{pick("บัญชีเงินฝากจำลอง", "Demo wallet")}</span>
                  <span className="mt-0.5 block truncate text-[14px] font-semibold">
                    {loading ? "—" : formatPrice(wallet.balance, lang)}
                  </span>
                  <span className="mt-0.5 block truncate text-[10px] text-primary">
                    {pick("เติมเงินรับโบนัส 5%", "Top up for a 5% bonus")}
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </section>

          <section id="account-membership" className="mt-10 scroll-mt-24">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="eyebrow">{pick("สิทธิ์สมาชิก", "MEMBERSHIP")}</p>
                <h2 className="mt-1 font-heading text-xl font-semibold">{pick("แพ็กเกจ Green Nook", "Green Nook membership")}</h2>
              </div>
              <Link
                to="/membership"
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-primary/20 bg-primary px-4 text-[12px] font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                {membership ? pick("เปลี่ยนแพ็กเกจ", "Change plan") : pick("ดูแพ็กเกจทั้งหมด", "View all plans")}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            {loading ? (
              <div className="h-36 animate-pulse rounded-2xl border border-border/70 bg-card" />
            ) : membership ? (
              <article className="relative overflow-hidden rounded-[1.4rem] border border-primary/25 bg-[linear-gradient(120deg,hsl(141_22%_18%),hsl(141_16%_24%)_70%,hsl(98_24%_30%))] p-5 text-[hsl(54_30%_94%)] shadow-[0_20px_55px_-38px_hsl(141_30%_10%)] sm:p-6">
                <span className="absolute -right-16 -top-20 h-48 w-48 rounded-full border border-white/10" />
                <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                  <div>
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[hsl(98_32%_81%)]">
                      <Crown className="h-3.5 w-3.5" />
                      {pick("กำลังใช้งาน", "Active plan")}
                    </span>
                    <h3 className="mt-4 font-heading text-2xl font-semibold">{membership.plan}</h3>
                    <p className="mt-1 text-[12px] text-white/65">
                      {membership.billing === "yearly"
                        ? pick("การชำระรายปี • ใช้งานต่อเนื่อง", "Yearly billing • Renews annually")
                        : pick("การชำระรายเดือน • ใช้งานต่อเนื่อง", "Monthly billing • Renews monthly")}
                    </p>
                    <p className="mt-2 inline-flex rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-[10px] font-medium text-[hsl(98_32%_81%)]">
                      {membership.plan === "Canopy"
                        ? pick("โบนัสเงินฝาก 12% • ส่วนลดสูงสุด 12%", "12% wallet bonus • up to 12% member discount")
                        : membership.plan === "Green Grove"
                          ? pick("โบนัสเงินฝาก 8% • ส่วนลดสมาชิก 8%", "8% wallet bonus • 8% member discount")
                          : pick("โบนัสเงินฝาก 5% • ส่วนลดสมาชิก 3%", "5% wallet bonus • 3% member discount")}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={cancelMembership}
                    className="h-10 rounded-xl border border-white/15 bg-white/[0.07] px-4 text-[12px] font-medium text-white/75 transition-colors hover:border-destructive/40 hover:bg-destructive/15 hover:text-white"
                  >
                    {pick("ยกเลิกแพ็กเกจ", "Cancel plan")}
                  </button>
                </div>
              </article>
            ) : (
              <article className="grid gap-4 rounded-[1.4rem] border border-dashed border-primary/25 bg-[linear-gradient(120deg,hsl(98_35%_96%),hsl(54_40%_98%))] p-5 sm:grid-cols-[1fr_auto] sm:items-center sm:p-6">
                <div>
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-primary-foreground">
                    <Crown className="h-5 w-5" strokeWidth={1.7} />
                  </span>
                  <h3 className="mt-3 font-heading text-lg font-semibold">
                    {pick("ปลดล็อกการดูแลต้นไม้ครบรูปแบบ", "Unlock complete plant care")}
                  </h3>
                  <p className="mt-1 max-w-xl text-[12px] leading-relaxed text-muted-foreground">
                    {pick(
                      "เริ่มต้นฟรี หรืออัปเกรดเป็นรายเดือนหรือรายปีเพื่อรับแจ้งเตือนดูแลต้นไม้ สิทธิ์พิเศษ และของรางวัลสมาชิก",
                      "Start free or upgrade monthly or yearly for care reminders, member-only perks and seasonal rewards."
                    )}
                  </p>
                </div>
                <Link
                  to="/membership"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-[12px] font-medium text-primary-foreground"
                >
                  {pick("สมัครสมาชิก", "Join membership")}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </article>
            )}
          </section>

          <section id="account-analytics" className="mt-10 scroll-mt-24">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="eyebrow">{pick("ภาพรวมการสั่งซื้อ", "ORDER ACTIVITY")}</p>
                <h2 className="mt-1 font-heading text-xl font-semibold">
                  {pick("จังหวะการเติบโตของมุมสีเขียว", "Your Green Nook activity")}
                </h2>
              </div>
              <span className="rounded-full border border-border/70 bg-card px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                {pick("6 เดือนล่าสุด", "LAST 6 MONTHS")}
              </span>
            </div>

            <div className="grid gap-4 xl:grid-cols-[1.55fr_1fr]">
              <article data-glow-card className="min-w-0 rounded-2xl border border-border/70 bg-card p-4 shadow-[0_16px_45px_-35px_rgba(38,55,32,0.45)] sm:p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-heading text-[14px] font-semibold">
                      {pick("จำนวนคำสั่งซื้อรายเดือน", "Orders over time")}
                    </h3>
                    <p className="mt-1 text-[11px] text-muted-foreground">
                      {pick("นับจากคำสั่งซื้อที่ผูกกับบัญชีนี้", "Based on orders linked to this account")}
                    </p>
                  </div>
                  <span className="rounded-lg bg-secondary/70 px-2.5 py-1.5 text-[10px] font-semibold text-primary">
                    {pick("รายการ", "ORDERS")}
                  </span>
                </div>

                <div className="mt-4">
                  {loading ? (
                    <div className="grid h-[250px] place-items-center rounded-xl bg-secondary/20">
                      <span className="h-8 w-8 animate-pulse rounded-full bg-primary/15" />
                    </div>
                  ) : (
                    <ChartContainer
                      config={{ orders: { label: pick("คำสั่งซื้อ", "Orders"), color: "hsl(var(--primary))" } }}
                      className="h-[250px] w-full !aspect-auto"
                    >
                      <AreaChart data={monthlyOrderData} margin={{ top: 10, right: 8, left: -18, bottom: 0 }}>
                        <defs>
                          <linearGradient id="account-order-fill" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0.015} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid vertical={false} stroke="hsl(var(--border))" strokeDasharray="4 5" />
                        <XAxis
                          dataKey="month"
                          axisLine={false}
                          tickLine={false}
                          tick={{ fontSize: 11 }}
                          tickMargin={10}
                        />
                        <YAxis
                          allowDecimals={false}
                          axisLine={false}
                          tickLine={false}
                          tick={{ fontSize: 10 }}
                          tickMargin={8}
                          width={32}
                        />
                        <ChartTooltip
                          cursor={{ stroke: "hsl(var(--border))", strokeDasharray: "4 4" }}
                          content={({ active, payload, label }) =>
                            active && payload?.length ? (
                              <div className="rounded-xl border border-border/70 bg-background px-3 py-2 text-xs shadow-lg">
                                <p className="font-medium">{label}</p>
                                <p className="mt-1 text-muted-foreground">
                                  {payload[0].value} {pick("คำสั่งซื้อ", "orders")}
                                </p>
                              </div>
                            ) : null
                          }
                        />
                        <Area
                          type="monotone"
                          dataKey="orders"
                          stroke="hsl(var(--primary))"
                          strokeWidth={2.5}
                          fill="url(#account-order-fill)"
                          activeDot={{ r: 4, fill: "hsl(var(--background))", stroke: "hsl(var(--primary))", strokeWidth: 2 }}
                        />
                      </AreaChart>
                    </ChartContainer>
                  )}
                </div>
                {!loading && orders.length === 0 && (
                  <p className="mt-1 text-center text-[11px] text-muted-foreground">
                    {pick("กราฟจะเริ่มมีข้อมูลเมื่อมีคำสั่งซื้อแรก", "This chart will fill in after your first order.")}
                  </p>
                )}
              </article>

              <article data-glow-card className="min-w-0 rounded-2xl border border-border/70 bg-card p-4 shadow-[0_16px_45px_-35px_rgba(38,55,32,0.45)] sm:p-5">
                <div>
                  <h3 className="font-heading text-[14px] font-semibold">
                    {pick("สถานะคำสั่งซื้อ", "Order status")}
                  </h3>
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    {pick("สรุปจากรายการในบัญชีนี้", "A breakdown of this account's orders")}
                  </p>
                </div>

                {loading ? (
                  <div className="grid h-[250px] place-items-center">
                    <span className="h-24 w-24 animate-pulse rounded-full border-[14px] border-secondary/70" />
                  </div>
                ) : orders.length === 0 ? (
                  <div className="flex min-h-[250px] flex-col items-center justify-center text-center">
                    <span className="grid h-24 w-24 place-items-center rounded-full border-[12px] border-secondary/60 text-2xl font-semibold text-primary">
                      0
                    </span>
                    <p className="mt-4 text-[13px] font-medium">
                      {pick("ยังไม่มีคำสั่งซื้อ", "No orders yet")}
                    </p>
                    <p className="mt-1 max-w-[220px] text-[11px] leading-relaxed text-muted-foreground">
                      {pick("เมื่อคุณสั่งซื้อ สัดส่วนสถานะจะแสดงตรงนี้", "Order statuses will appear here after you place an order.")}
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="relative mt-3">
                      <ChartContainer
                        config={Object.fromEntries(
                          orderStatusData.map((item) => [item.key, { label: item.label, color: item.color }]),
                        )}
                        className="h-[190px] w-full !aspect-auto"
                      >
                        <PieChart>
                          <ChartTooltip
                            content={({ active, payload }) =>
                              active && payload?.length ? (
                                <div className="rounded-xl border border-border/70 bg-background px-3 py-2 text-xs shadow-lg">
                                  <p className="font-medium">{payload[0].name}</p>
                                  <p className="mt-1 text-muted-foreground">
                                    {payload[0].value} {pick("คำสั่งซื้อ", "orders")}
                                  </p>
                                </div>
                              ) : null
                            }
                          />
                          <Pie
                            data={orderStatusData}
                            dataKey="count"
                            nameKey="label"
                            innerRadius={58}
                            outerRadius={82}
                            paddingAngle={3}
                            stroke="hsl(var(--card))"
                            strokeWidth={3}
                          >
                            {orderStatusData.map((item) => (
                              <Cell key={item.key} fill={item.color} />
                            ))}
                          </Pie>
                        </PieChart>
                      </ChartContainer>
                      <div className="pointer-events-none absolute inset-0 grid place-items-center">
                        <span className="text-center">
                          <span className="block font-heading text-2xl font-semibold leading-none">{orders.length}</span>
                          <span className="mt-1 block text-[9px] uppercase tracking-[0.12em] text-muted-foreground">
                            {pick("คำสั่งซื้อ", "orders")}
                          </span>
                        </span>
                      </div>
                    </div>
                    <ul className="mt-1 space-y-2.5">
                      {orderStatusData.map((item) => (
                        <li key={item.key} className="flex items-center justify-between gap-3 text-[11px]">
                          <span className="flex min-w-0 items-center gap-2 text-muted-foreground">
                            <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: item.color }} />
                            <span className="truncate">{item.label}</span>
                          </span>
                          <span className="font-semibold tabular-nums text-foreground">{item.count}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </article>
            </div>
          </section>

          <section id="account-addresses" className="mt-10 scroll-mt-24">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="eyebrow">{pick("จัดส่งถึงคุณ", "DELIVERY")}</p>
                <h2 className="mt-1 font-heading text-xl font-semibold">{pick("ที่อยู่จัดส่ง", "Delivery addresses")}</h2>
                <p className="mt-1 text-[13px] text-muted-foreground">
                  {pick(
                    "ที่อยู่หลักจะถูกเติมให้อัตโนมัติเมื่อคุณสั่งซื้อ",
                    "Your default address is pre-filled at checkout."
                  )}
                </p>
              </div>
              {!editor && (
                <button
                  type="button"
                  onClick={() => setEditor({})}
                  className="inline-flex h-10 items-center gap-2 rounded-xl bg-primary px-4 text-[12px] font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  <Plus className="h-4 w-4" strokeWidth={2} /> {pick("เพิ่มที่อยู่", "Add address")}
                </button>
              )}
            </div>

            {editor && (
              <div className="mt-4">
                <AddressForm
                  initial={editor.id ? editor : undefined}
                  submitting={busy}
                  onSubmit={save}
                  onCancel={() => setEditor(null)}
                />
              </div>
            )}

            {loading ? (
              <p className="mt-4 text-[13px] text-muted-foreground">{pick("กำลังโหลด...", "Loading...")}</p>
            ) : addresses.length === 0 ? (
              !editor && (
                <div className="mt-4 rounded-2xl border border-dashed border-border bg-card/60 py-10 text-center">
                  <MapPin className="mx-auto h-6 w-6 text-primary/70" strokeWidth={1.6} />
                  <p className="mt-3 font-heading text-[15px] font-medium">
                    {pick("ยังไม่มีที่อยู่ที่บันทึกไว้", "No saved addresses yet")}
                  </p>
                  <p className="mt-1 text-[13px] text-muted-foreground">
                    {pick("เพิ่มที่อยู่แรกเพื่อสั่งซื้อได้เร็วขึ้น", "Add your first one to check out faster.")}
                  </p>
                </div>
              )
            ) : (
              <div className="mt-4 grid gap-3 xl:grid-cols-2">
                {addresses.map((address) => (
                  <AddressCard
                    key={address.id}
                    address={address}
                    busy={busy}
                    onEdit={setEditor}
                    onDelete={remove}
                    onMakeDefault={makeDefault}
                  />
                ))}
              </div>
            )}
          </section>

          <section id="account-orders" className="mt-10 scroll-mt-24">
            <div>
              <p className="eyebrow">{pick("ติดตามรายการ", "YOUR ACTIVITY")}</p>
              <h2 className="mt-1 font-heading text-xl font-semibold">{pick("คำสั่งซื้อของฉัน", "My orders")}</h2>
              <p className="mt-1 flex items-center gap-1.5 text-[13px] text-muted-foreground">
                <ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.7} />
                {pick("แสดงเฉพาะคำสั่งซื้อที่ผูกกับบัญชีนี้", "Only orders linked to this account are shown.")}
              </p>
            </div>
            <div className="mt-4">
              {loading ? (
                <p className="text-[13px] text-muted-foreground">{pick("กำลังโหลด...", "Loading...")}</p>
              ) : (
                <OrderList orders={orders} />
              )}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

function AccountStat({ icon: Icon, label, value, detail }) {
  return (
    <article
      data-glow-card
      className="min-w-0 rounded-2xl border border-border/70 bg-card p-4 shadow-[0_12px_35px_-28px_rgba(38,55,32,0.35)] sm:p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-secondary/70 text-primary">
          <Icon className="h-4.5 w-4.5" strokeWidth={1.7} />
        </span>
        <ArrowUpRight className="h-4 w-4 text-muted-foreground/45" />
      </div>
      <p className="mt-4 text-[11px] font-medium text-muted-foreground">{label}</p>
      <p className="mt-1 truncate font-heading text-xl font-semibold text-foreground">{value}</p>
      <p className="mt-1 truncate text-[11px] text-muted-foreground">{detail}</p>
    </article>
  );
}