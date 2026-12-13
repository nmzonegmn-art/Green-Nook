import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Crown,
  Gift,
  Leaf,
  Medal,
  ShieldCheck,
  Sparkles,
  WalletCards,
} from "lucide-react";
import { Banner } from "@/components/ui/banner";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/_site/leaderboard")({
  head: () => ({
    meta: [
      { title: "อันดับสมาชิก — Green Nook" },
      {
        name: "description",
        content: "ดูตัวอย่างอันดับสมาชิกและสิทธิพิเศษสำหรับผู้สนับสนุน Green Nook",
      },
    ],
  }),
  component: LeaderboardPage,
});

const DEMO_RANKS = [
  {
    rank: 1,
    name: "สมาชิกตัวอย่าง A",
    spending: 12450,
    cashback: "10%",
    cap: 1000,
    privilegeTh: "เลือกชมคอลเลกชันใหม่ก่อน",
    privilegeEn: "Early access to new collections",
    color: "border-amber-300/70 bg-amber-50/80",
    iconColor: "text-amber-600",
    Icon: Crown,
  },
  {
    rank: 2,
    name: "สมาชิกตัวอย่าง B",
    spending: 8920,
    cashback: "5%",
    cap: 500,
    privilegeTh: "จัดส่งฟรี 1 ครั้ง",
    privilegeEn: "One free delivery",
    color: "border-slate-300/80 bg-slate-50/80",
    iconColor: "text-slate-500",
    Icon: Medal,
  },
  {
    rank: 3,
    name: "สมาชิกตัวอย่าง C",
    spending: 6780,
    cashback: "3%",
    cap: 300,
    privilegeTh: "คูปองส่วนลดตัวอย่าง ฿100",
    privilegeEn: "Sample ฿100 discount coupon",
    color: "border-orange-300/70 bg-orange-50/80",
    iconColor: "text-orange-700",
    Icon: Medal,
  },
];

const PRIZES = [
  {
    rank: 1,
    cashback: "10%",
    cap: 1000,
    titleTh: "อันดับที่ 1",
    titleEn: "1st place",
    privilegeTh: "เลือกชมคอลเลกชันใหม่ก่อน",
    privilegeEn: "Early access to new collections",
    Icon: Crown,
    color: "bg-amber-100 text-amber-700",
  },
  {
    rank: 2,
    cashback: "5%",
    cap: 500,
    titleTh: "อันดับที่ 2",
    titleEn: "2nd place",
    privilegeTh: "จัดส่งฟรี 1 ครั้ง",
    privilegeEn: "One free delivery",
    Icon: Medal,
    color: "bg-slate-100 text-slate-600",
  },
  {
    rank: 3,
    cashback: "3%",
    cap: 300,
    titleTh: "อันดับที่ 3",
    titleEn: "3rd place",
    privilegeTh: "คูปองส่วนลดตัวอย่าง ฿100",
    privilegeEn: "Sample ฿100 discount coupon",
    Icon: Medal,
    color: "bg-orange-100 text-orange-700",
  },
];

function LeaderboardPage() {
  const { lang, pick } = useLang();
  const month = new Intl.DateTimeFormat(lang === "en" ? "en-US" : "th-TH", {
    month: "long",
    year: "numeric",
  }).format(new Date());
  const formatMoney = (value) =>
    new Intl.NumberFormat(lang === "en" ? "en-US" : "th-TH", {
      style: "currency",
      currency: "THB",
      maximumFractionDigits: 0,
    }).format(value);

  return (
    <div className="container-page py-8 sm:py-12">
      <Banner
        id="leaderboard-preview-notice"
        changeLayout={false}
        height="3.25rem"
        className="static z-auto mb-7 rounded-2xl border border-primary/15"
        closeLabel={pick("ปิดประกาศ", "Close announcement")}
        message={pick(
          "ตัวอย่างหน้าจัดอันดับ — ชื่อ ยอดใช้จ่าย และรางวัลด้านล่างเป็นข้อมูลสาธิต",
          "Leaderboard preview — names, spending and rewards below are demo data",
        )}
      />

      <header className="relative isolate overflow-hidden rounded-[1.75rem] border border-[hsl(98_24%_42%/0.25)] bg-[linear-gradient(130deg,hsl(141_24%_18%),hsl(141_18%_25%)_58%,hsl(98_24%_31%))] px-6 py-8 text-[hsl(54_30%_94%)] shadow-[0_24px_70px_-44px_hsl(141_30%_10%/0.75)] sm:px-9 sm:py-10">
        <span className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full border border-white/10 shadow-[inset_0_0_0_2rem_rgba(255,255,255,0.025),inset_0_0_0_4rem_rgba(255,255,255,0.02)]" />
        <div className="relative z-[1] flex flex-col justify-between gap-7 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[hsl(98_32%_81%)]">
              GREEN NOOK <span className="mx-1.5 text-white/35">/</span>{" "}
              {pick("อันดับสมาชิก", "MEMBER LEADERBOARD")}
            </p>
            <h1 className="mt-4 font-heading text-3xl font-semibold leading-tight sm:text-4xl">
              {pick("เติบโตไปด้วยกัน", "Growing together")}
            </h1>
            <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-white/75 sm:text-[15px]">
              {pick(
                "ชวนดูตัวอย่างอันดับสมาชิกและสิทธิพิเศษสำหรับผู้สนับสนุน Green Nook",
                "A preview of member rankings and thank-you rewards for supporting Green Nook.",
              )}
            </p>
          </div>
          <div className="flex w-fit items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.08] px-4 py-3 backdrop-blur-md">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[hsl(98_29%_87%/0.16)] text-[hsl(98_29%_87%)]">
              <ShieldCheck className="h-5 w-5" strokeWidth={1.6} />
            </span>
            <span>
              <span className="block text-[12px] font-medium">
                {pick("รอบตัวอย่าง", "Demo period")}
              </span>
              <span className="mt-0.5 block text-[11px] text-white/60">{month}</span>
            </span>
          </div>
        </div>
      </header>

      <section aria-labelledby="sample-ranking-title" className="py-12 sm:py-16">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">{pick("อันดับตัวอย่าง", "SAMPLE RANKING")}</p>
            <h2 id="sample-ranking-title" className="mt-2 text-2xl font-semibold sm:text-3xl">
              {pick("สมาชิกยอดใช้จ่ายสูงสุด 3 อันดับ", "Top 3 member spenders")}
            </h2>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-amber-300/60 bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-800">
            <Sparkles className="h-3.5 w-3.5" />
            {pick("ข้อมูลสาธิต ไม่ใช่อันดับจริง", "Demo data, not a live ranking")}
          </span>
        </div>

        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {[DEMO_RANKS[1], DEMO_RANKS[0], DEMO_RANKS[2]].map((member) => {
            const Icon = member.Icon;
            return (
              <article
                key={member.rank}
                className={`relative overflow-hidden rounded-[1.4rem] border p-5 shadow-[0_14px_38px_-32px_rgba(38,55,32,0.55)] sm:p-6 ${
                  member.color
                } ${member.rank === 1 ? "md:-translate-y-3 md:shadow-[0_20px_48px_-30px_rgba(143,102,18,0.35)]" : ""}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className={`grid h-12 w-12 place-items-center rounded-2xl bg-white/80 ${member.iconColor}`}>
                    <Icon className="h-6 w-6" strokeWidth={1.7} />
                  </span>
                  <span className="rounded-full bg-white/70 px-3 py-1 text-xs font-semibold text-foreground/75">
                    {pick(`อันดับ ${member.rank}`, `Rank ${member.rank}`)}
                  </span>
                </div>
                <p className="mt-5 text-lg font-semibold">{pick(member.name, `Sample member ${member.rank}`)}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {pick("ยอดใช้จ่ายตัวอย่าง", "Sample spending")}
                </p>
                <p className="mt-1 text-2xl font-semibold tracking-tight">{formatMoney(member.spending)}</p>
                <div className="mt-5 flex items-center justify-between gap-3 border-t border-foreground/10 pt-4 text-sm">
                  <span className="text-muted-foreground">{pick("เครดิตคืนตัวอย่าง", "Sample cashback")}</span>
                  <span className="font-semibold">{member.cashback}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {pick("สูงสุด", "Up to")} {formatMoney(member.cap)} ·{" "}
                  {pick(member.privilegeTh, member.privilegeEn)}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="sample-rewards-title" className="pb-12 sm:pb-16">
        <div className="max-w-2xl">
          <p className="eyebrow">{pick("สิทธิพิเศษ", "MEMBER PERKS")}</p>
          <h2 id="sample-rewards-title" className="mt-2 text-2xl font-semibold sm:text-3xl">
            {pick("รางวัลสำหรับ 3 อันดับแรก", "Rewards for the top three")}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {pick(
              "อัตราและสิทธิด้านล่างเป็นแนวทางตัวอย่าง ยังไม่มีการคำนวณหรือมอบเครดิตคืนจริง",
              "Rates and perks below are examples; cashback is not currently calculated or issued.",
            )}
          </p>
        </div>
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {PRIZES.map((prize) => {
            const Icon = prize.Icon;
            return (
              <article key={prize.rank} className="rounded-2xl border border-border/70 bg-card p-5">
                <div className="flex items-center gap-3">
                  <span className={`grid h-11 w-11 place-items-center rounded-xl ${prize.color}`}>
                    <Icon className="h-5 w-5" strokeWidth={1.7} />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold">{pick(prize.titleTh, prize.titleEn)}</h3>
                    <p className="text-xs text-muted-foreground">
                      {pick("สิทธิ์ตัวอย่าง", "Sample reward")}
                    </p>
                  </div>
                </div>
                <p className="mt-5 flex items-center gap-2 text-lg font-semibold">
                  <WalletCards className="h-4 w-4 text-primary" />
                  {pick(`เครดิตคืน ${prize.cashback}`, `${prize.cashback} cashback`)}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {pick("สูงสุด", "Up to")} {formatMoney(prize.cap)}
                </p>
                <p className="mt-4 flex items-start gap-2 text-sm text-foreground/80">
                  <Gift className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  {pick(prize.privilegeTh, prize.privilegeEn)}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <aside className="flex flex-col gap-4 rounded-2xl border border-primary/15 bg-secondary/45 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
            <Leaf className="h-5 w-5" />
          </span>
          <div>
            <h2 className="font-semibold">
              {pick("อยากร่วมเป็นสมาชิกไหม?", "Want to join the community?")}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {pick(
                "เลือกต้นไม้ที่ใช่ แล้วติดตามคำสั่งซื้อได้จากบัญชีของคุณ",
                "Find your plant and keep track of your orders from your account.",
              )}
            </p>
          </div>
        </div>
        <Link
          to="/shop"
          className="inline-flex w-fit items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          {pick("เลือกชมสินค้า", "Browse plants")}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </aside>
    </div>
  );
}
