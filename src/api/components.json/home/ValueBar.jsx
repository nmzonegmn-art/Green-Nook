import { Leaf, ShieldCheck, Truck, MessageCircle } from "lucide-react";
import { useLang } from "@/lib/i18n";

const ITEMS = [
  { icon: Leaf, th: "เลี้ยงง่าย คัดแล้ว", en: "Easy, hand-picked", textTh: "บอกระดับความยากตามจริงทุกต้น", textEn: "Every plant lists its real difficulty" },
  { icon: ShieldCheck, th: "รับประกัน 14 วัน", en: "14-day guarantee", textTh: "เสียหายจากการขนส่ง เปลี่ยนให้ฟรี", textEn: "Damaged in transit? Replaced free" },
  { icon: Truck, th: "ส่งฟรีครบ 700 บาท", en: "Free shipping over ฿700", textTh: "ส่งภายใน 1–3 วันทำการ", textEn: "Ships in 1–3 working days" },
  { icon: MessageCircle, th: "ปรึกษาฟรีทางไลน์", en: "Free LINE support", textTh: "ดูแลต่อเนื่องหลังซื้อ", textEn: "Care advice after you buy" },
];

export default function ValueBar() {
  const { pick } = useLang();

  return (
    <section className="border-y border-border/70 bg-card/60">
      <div className="container-page grid gap-6 py-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8 lg:py-10">
        {ITEMS.map((item) => (
          <div key={item.en} className="flex items-start gap-3">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
              <item.icon className="h-4.5 w-4.5" strokeWidth={1.6} />
            </span>
            <div>
              <p className="font-heading text-sm font-medium">{pick(item.th, item.en)}</p>
              <p className="mt-0.5 text-[13px] leading-relaxed text-muted-foreground">{pick(item.textTh, item.textEn)}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}