import { Link } from "@tanstack/react-router";
import { Sun, CloudSun, Sunrise } from "lucide-react";
import { useLang } from "@/lib/i18n";

const LEVELS = [
  {
    id: "low",
    icon: CloudSun,
    th: "ห้องแสงน้อย",
    en: "Low-light room",
    textTh: "ไม่มีหน้าต่าง หรือแสงอ้อมทั้งวัน",
    textEn: "No window, or only indirect light all day",
    plantsTh: "ซีซีแซท · ลิ้นมังกร · พลูด่าง",
    plantsEn: "ZZ Plant · Snake Plant · Pothos",
  },
  {
    id: "mid",
    icon: Sunrise,
    th: "ห้องแสงปานกลาง",
    en: "Medium-light room",
    textTh: "มีหน้าต่างแต่ไม่โดนแดดตรง",
    textEn: "A window, but no direct sun",
    plantsTh: "พลูด่าง · เฟิร์นบอสตัน · ยางอินเดีย",
    plantsEn: "Pothos · Boston Fern · Rubber Plant",
  },
  {
    id: "high",
    icon: Sun,
    th: "ห้องแสงเยอะ",
    en: "Bright room",
    textTh: "ริมหน้าต่างที่มีแดดบ้าง",
    textEn: "By a window that gets some sun",
    plantsTh: "ไทรใบสัก · ยางอินเดีย · ลิ้นมังกร",
    plantsEn: "Fiddle-leaf Fig · Rubber Plant · Snake Plant",
  },
];

export default function LightPicker() {
  const { pick } = useLang();

  return (
    <section className="section-pad bg-secondary/40">
      <div className="container-page">
        <div className="max-w-xl">
          <p className="eyebrow">{pick("เลือกตามแสงในห้อง", "Shop by light")}</p>
          <h2 className="mt-3 font-heading text-2xl font-semibold sm:text-3xl">
            {pick("ห้องของคุณได้แสงแบบไหน", "How much light does your room get?")}
          </h2>
          <p className="mt-2 text-[15px] text-muted-foreground">
            {pick(
              "เลือกแบบที่ใกล้ที่สุด แล้วดูเฉพาะต้นไม้ที่อยู่รอดในสภาพนั้น",
              "Pick the closest match and see only the plants that thrive in it."
            )}
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {LEVELS.map((level) => (
            <Link
              key={level.id}
              to="/shop"
              search={{ light: level.id }}
              className="group rounded-2xl border border-border/70 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary text-primary">
                <level.icon className="h-5 w-5" strokeWidth={1.6} />
              </span>
              <h3 className="mt-4 font-heading text-base font-medium">{pick(level.th, level.en)}</h3>
              <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">{pick(level.textTh, level.textEn)}</p>
              <p className="mt-4 text-[13px] text-primary">{pick(level.plantsTh, level.plantsEn)}</p>
              <p className="mt-4 text-[13px] font-medium text-foreground/70 transition-colors group-hover:text-primary">
                {pick("ดูต้นไม้ในกลุ่มนี้ →", "See these plants →")}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}