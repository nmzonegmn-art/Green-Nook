import { useEffect, useRef } from "react";
import { ArrowDown, ArrowRight, Clock3, Leaf, MapPin, MessageCircle, ShieldCheck } from "lucide-react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gsap } from "gsap";
import { DESK_IMAGE, HERO_IMAGE, STUDIO_IMAGE } from "@/data/products";
import { contactChannels } from "@/data/content";
import { useLang } from "@/lib/i18n";
import { useReducedMotion } from "framer-motion";

const SCENE_IMAGES = [HERO_IMAGE, DESK_IMAGE, STUDIO_IMAGE];

export default function ContactCinematicHero() {
  const trackRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const { pick } = useLang();

  useEffect(() => {
    if (prefersReducedMotion) return undefined;
    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      const backgrounds = gsap.utils.toArray(".contact-cinematic-backdrop", trackRef.current);
      gsap.set(backgrounds.slice(1), { autoAlpha: 0, scale: 1.06 });

      gsap.timeline({
        scrollTrigger: {
          trigger: trackRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      })
        .to(backgrounds[0], { autoAlpha: 0, scale: 1.1, duration: 1 }, 0.75)
        .to(backgrounds[1], { autoAlpha: 1, scale: 1, duration: 1 }, 0.75)
        .to(backgrounds[1], { autoAlpha: 0, scale: 1.1, duration: 1 }, 1.7)
        .to(backgrounds[2], { autoAlpha: 1, scale: 1, duration: 1 }, 1.7);
    }, trackRef);

    return () => context.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={trackRef}
      className={`contact-cinematic-track relative isolate overflow-clip bg-[hsl(141_24%_14%)] text-white ${
        prefersReducedMotion ? "h-auto" : "h-[260svh]"
      }`}
    >
      <div
        className={`contact-cinematic-stage ${
          prefersReducedMotion
            ? "relative min-h-[42rem]"
            : "sticky top-16 h-[calc(100svh-4rem)] sm:top-20 sm:h-[calc(100svh-5rem)]"
        } isolate flex items-start overflow-hidden lg:items-center`}
      >
        {SCENE_IMAGES.map((src, index) => (
          <img
            key={src}
            src={src}
            alt=""
            aria-hidden="true"
            className={`contact-cinematic-backdrop absolute inset-0 h-full w-full object-cover ${
              index === 0 ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(12,31,21,0.91)_0%,rgba(12,31,21,0.66)_48%,rgba(12,31,21,0.28)_100%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(239,244,221,0.14)_1px,transparent_1px)] bg-[size:9px_9px] opacity-30 [mask-image:linear-gradient(180deg,transparent,black_22%,black_82%,transparent)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[hsl(141_24%_14%)] to-transparent" />

        <div className="container-page relative z-10 grid w-full items-center gap-8 py-8 sm:py-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="max-w-2xl">
            <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[hsl(98_36%_78%)]">
              <Leaf className="h-4 w-4" strokeWidth={1.7} />
              GREEN NOOK <span className="text-white/45">/</span> {pick("ติดต่อเรา", "CONTACT")}
            </p>
            <h1 className="mt-5 max-w-xl font-heading text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
              {pick("มุมเขียวของคุณ", "Your green nook")}
              <span className="mt-2 block text-[hsl(98_42%_77%)]">
                {pick("เราช่วยดูแลได้", "we can help it grow")}
              </span>
            </h1>
            <p className="mt-5 max-w-lg text-sm leading-7 text-white/78 sm:text-base">
              {pick(
                "ถามเรื่องต้นไม้ แสงในห้อง การจัดส่ง หรือการเคลมได้เลย ทีม Green Nook พร้อมช่วยให้คุณเลือกและดูแลต้นไม้ได้เหมาะกับพื้นที่จริง",
                "Ask us about plants, room light, delivery or claims. Green Nook is here to help you choose and care for plants that fit your real space."
              )}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#contact-form"
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-[hsl(98_34%_78%)] px-5 text-sm font-semibold text-[hsl(141_24%_14%)] transition hover:bg-[hsl(98_38%_85%)]"
              >
                {pick("ส่งข้อความถึงเรา", "Send us a message")}
                <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
              </a>
              <a
                href="#contact-map"
                className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-white/15"
              >
                <MapPin className="h-4 w-4" strokeWidth={1.7} />
                {pick("ดูแผนที่", "View the map")}
              </a>
            </div>

            {!prefersReducedMotion && (
              <a
                href="#contact-form"
                className="mt-10 inline-flex items-center gap-2 text-xs tracking-wide text-white/65 transition hover:text-white"
              >
                <ArrowDown className="h-4 w-4 animate-bounce" strokeWidth={1.6} />
                {pick("เลื่อนลงเพื่อดูช่องทางติดต่อ", "Scroll to explore contact options")}
              </a>
            )}
          </div>

          <div className="mx-auto hidden w-full max-w-sm lg:mr-2 lg:block">
            <div className="rounded-[1.8rem] border border-white/20 bg-[linear-gradient(145deg,rgba(255,255,255,0.18),rgba(255,255,255,0.07))] p-5 shadow-[0_35px_90px_-40px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:p-6">
              <div className="flex items-center gap-3 border-b border-white/15 pb-4">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[hsl(98_34%_78%/0.18)] text-[hsl(98_42%_82%)]">
                  <MessageCircle className="h-5 w-5" strokeWidth={1.7} />
                </span>
                <div>
                  <p className="font-heading text-sm font-medium">{pick("ทีม Green Nook", "Green Nook team")}</p>
                  <p className="mt-0.5 text-xs text-white/60">{pick("คุยกับคนดูแลร้านโดยตรง", "Talk directly with our team")}</p>
                </div>
                <span className="ml-auto h-2.5 w-2.5 rounded-full bg-[hsl(98_52%_68%)] shadow-[0_0_16px_hsl(98_52%_68%/0.8)]" />
              </div>

              <div className="space-y-3 py-5">
                {[
                  pick("ถามเรื่องสินค้า", "Product questions"),
                  pick("ติดตามพัสดุ", "Delivery updates"),
                  pick("ปรึกษาหรือเคลมต้นไม้", "Plant care or claims"),
                ].map((item, index) => (
                  <div key={item} className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/10 px-3.5 py-3">
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-[hsl(98_34%_78%/0.16)] text-[11px] font-semibold text-[hsl(98_42%_82%)]">
                      0{index + 1}
                    </span>
                    <span className="text-[13px] text-white/85">{item}</span>
                  </div>
                ))}
              </div>

              <a
                href={contactChannels[0].href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl bg-[hsl(98_34%_78%)]/15 px-4 py-3.5 text-sm text-white transition hover:bg-[hsl(98_34%_78%)]/25"
              >
                <span className="flex items-center gap-2">
                  <MessageCircle className="h-4 w-4 text-[hsl(98_42%_82%)]" strokeWidth={1.7} />
                  LINE {contactChannels[0].value}
                </span>
                <ArrowRight className="h-4 w-4 text-white/70" strokeWidth={1.7} />
              </a>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[11px] text-white/60">
                <span className="inline-flex items-center gap-1.5">
                  <Clock3 className="h-3.5 w-3.5" strokeWidth={1.7} />
                  {pick("ตอบทุกวัน 09:00–18:00", "Daily, 09:00–18:00")}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.7} />
                  {pick("รับประกัน 14 วัน", "14-day guarantee")}
                </span>
              </div>
            </div>
            <p className="mt-4 text-center text-[10px] font-medium uppercase tracking-[0.18em] text-white/45">
              {pick("ค่อย ๆ เลื่อน แล้วคุยกับเราได้เลย", "Take your time. We are here to help.")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
