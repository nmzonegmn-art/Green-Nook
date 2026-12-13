import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { HERO_IMAGE } from "@/data/products";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export default function Hero() {
  const { pick, isEn } = useLang();

  return (
    <section className="relative overflow-hidden">
      <div className="container-page grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:py-24">
        <div>
          <p className="eyebrow">{pick("ต้นไม้สำหรับคนห้องเล็ก", "Plants for small-space living")}</p>
          <h1
            className={cn(
              "mt-4 font-heading text-[2.1rem] font-semibold sm:text-5xl lg:text-[3.6rem]",
              isEn && "lg:text-[2.5rem]"
            )}
          >
            {pick("มุมสีเขียวเล็ก ๆ", "A little green corner")}
            <br />
            {pick("ที่เลี้ยงรอดจริง", "that actually survives")}
          </h1>
          <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-muted-foreground sm:text-base">
            {pick(
              "ต้นไม้ดูแลง่าย เลือกให้เหมาะกับแสงในห้องคุณ ส่งถึงบ้านพร้อมรับประกัน 14 วัน ถ้าไม่แน่ใจว่าจะเลือกต้นไหน ลองทำแบบทดสอบ 3 ข้อได้เลย",
              "Easy-care plants matched to the light in your room, delivered with a 14-day guarantee. Not sure which one? Take the three-question quiz."
            )}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/shop"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-[15px] font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              {pick("เลือกซื้อเลย", "Shop the plants")}
              <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
            </Link>
            <Link
              to="/quiz"
              className="inline-flex h-12 items-center justify-center rounded-xl border border-border bg-card px-6 text-[15px] font-medium text-foreground transition-colors hover:bg-secondary/60"
            >
              {pick("หาต้นไม้ที่ใช่", "Find your plant")}
            </Link>
          </div>
          <p className="mt-6 text-[13px] text-muted-foreground">
            {pick("ส่งฟรีเมื่อซื้อครบ 700 บาท · ส่งภายใน 1–3 วันทำการ", "Free shipping over ฿700 · ships in 1–3 working days")}
          </p>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-[2rem] bg-secondary/60">
            <Image
              src={HERO_IMAGE}
              alt={pick(
                "มุมห้องคอนโดที่มีต้นไม้ในกระถางเซรามิกวางบนชั้นไม้",
                "A condo corner with plants in ceramic pots on a wooden shelf"
              )}
              className="aspect-[4/3.4] w-full lg:aspect-[4/4.2]"
            />
          </div>
          <div className="absolute -bottom-5 left-4 rounded-2xl border border-border/70 bg-card/95 px-4 py-3 shadow-sm backdrop-blur sm:left-6">
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
              {pick("คัดมาแล้ว", "Hand-picked")}
            </p>
            <p className="mt-0.5 font-heading text-sm font-medium">
              {pick("12 ชิ้นที่เลี้ยงรอดในคอนโด", "12 pieces that survive condo life")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}