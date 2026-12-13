import { Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles } from "lucide-react";
import { useLang } from "@/lib/i18n";

export default function QuizCta() {
  const { pick } = useLang();

  return (
    <section className="section-pad">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[2rem] bg-[hsl(141_22%_16%)] px-7 py-12 text-center text-[hsl(54_30%_94%)] sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[hsl(98_29%_87%)]/10" />
          <div className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-[hsl(98_29%_87%)]/10" />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[12px]">
              <Sparkles className="h-3.5 w-3.5" strokeWidth={1.8} />{" "}
              {pick("3 ข้อ ใช้เวลาไม่ถึงนาที", "Three questions, under a minute")}
            </span>
            <h2 className="mx-auto mt-5 max-w-2xl font-heading text-2xl font-semibold leading-snug sm:text-[2rem]">
              {pick("ไม่แน่ใจว่าจะเลือกต้นไหน เริ่มจากห้องของคุณก่อน", "Not sure what to pick? Start with your room")}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-[hsl(54_20%_85%)]">
              {pick(
                "ตอบคำถามเรื่องแสง เวลาดูแล และสัตว์เลี้ยง แล้วเราจะแนะนำต้นไม้ที่เหมาะกับห้องคุณไม่เกิน 3 ต้น",
                "Tell us about your light, your free time and your pets, and we will suggest up to three plants that fit."
              )}
            </p>
            <Link
              to="/quiz"
              className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[hsl(98_29%_87%)] px-6 text-[15px] font-medium text-[hsl(141_25%_16%)] transition-transform hover:scale-[1.02]"
            >
              {pick("เริ่มทำแบบทดสอบ", "Start the quiz")}
              <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}