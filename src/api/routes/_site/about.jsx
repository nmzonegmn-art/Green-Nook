import { useEffect, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Pause, Play, Volume2 } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import GreenNookScrollStory from "@/components/ui/green-nook-scroll-story";
import Reviews from "@/components/home/Reviews";
import { brandStory, team, values } from "@/data/content";
import { STUDIO_IMAGE } from "@/data/products";
import { useLang } from "@/lib/i18n";

const STORY_CLIP_DURATION_MS = 30_000;
const STORY_VIDEO_URL =
  "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4";
const STORY_VIDEO_SOURCE =
  "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4";

export const Route = createFileRoute("/_site/about")({
  head: () => ({
    meta: [
      { title: "เกี่ยวกับเรา — Green Nook" },
      {
        name: "description",
        content: "เรื่องราวของ Green Nook ร้านต้นไม้สำหรับห้องเล็กที่เริ่มจากห้อง 25 ตร.ม. พร้อมค่านิยมและทีมงาน",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const { lang, pick } = useLang();
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isNarrating, setIsNarrating] = useState(false);
  const [playbackError, setPlaybackError] = useState("");
  const playbackTimerRef = useRef(null);

  const narration = lang === "en"
    ? "Green Nook began in a small 25-square-metre room, where seven plants didn't survive their first year. We learned that every plant needs different light and watering. Today, we choose easy-care plants for real homes, pack each one by hand, include a care card, and help customers after delivery. Our goal is simple: help every small space grow a little greener."
    : "Green Nook เริ่มจากห้องเล็ก ๆ 25 ตารางเมตร และต้นไม้เจ็ดต้นที่ไม่รอดในปีแรก เราเรียนรู้ว่าต้นไม้แต่ละชนิดต้องการแสงและน้ำต่างกัน วันนี้เราคัดต้นไม้ดูแลง่ายสำหรับบ้าน แพ็กทุกต้นด้วยมือ ใส่การ์ดแนะนำ และคอยช่วยเหลือหลังการขาย เป้าหมายของเราคือให้ทุกมุมเล็ก ๆ เขียวขึ้นได้จริง";

  useEffect(() => () => {
    window.clearTimeout(playbackTimerRef.current);
    window.speechSynthesis?.cancel();
    videoRef.current?.pause();
  }, []);

  const toggleStoryClip = async () => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      stopStoryClip();
      return;
    }

    setPlaybackError("");
    try {
      if (video.readyState < 1) {
        await new Promise((resolve, reject) => {
          video.addEventListener("loadedmetadata", resolve, { once: true });
          video.addEventListener("error", reject, { once: true });
        });
      }

      video.currentTime = 0;
      await video.play();
      setIsPlaying(true);
      playbackTimerRef.current = window.setTimeout(stopStoryClip, STORY_CLIP_DURATION_MS);

      if ("speechSynthesis" in window && "SpeechSynthesisUtterance" in window) {
        const utterance = new SpeechSynthesisUtterance(narration);
        utterance.lang = lang === "en" ? "en-US" : "th-TH";
        utterance.rate = 0.88;
        const matchingVoice = window.speechSynthesis
          .getVoices()
          .find((voice) => voice.lang.toLowerCase().startsWith(lang === "en" ? "en" : "th"));
        if (matchingVoice) utterance.voice = matchingVoice;
        utterance.onstart = () => setIsNarrating(true);
        utterance.onend = () => setIsNarrating(false);
        utterance.onerror = (event) => {
          setIsNarrating(false);
          if (event.error === "canceled" || event.error === "interrupted") return;
          setPlaybackError(pick("เปิดเสียงบรรยายไม่ได้ในเบราว์เซอร์นี้ อ่านบทบรรยายด้านล่างได้", "Narration is unavailable in this browser. You can read the transcript below."));
        };
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(utterance);
      } else {
        setPlaybackError(pick("เบราว์เซอร์นี้ไม่รองรับเสียงบรรยาย อ่านบทบรรยายด้านล่างได้", "Speech is not supported in this browser. You can read the transcript below."));
      }
    } catch {
      window.clearTimeout(playbackTimerRef.current);
      playbackTimerRef.current = null;
      window.speechSynthesis?.cancel();
      video.pause();
      setIsPlaying(false);
      setIsNarrating(false);
      setPlaybackError(pick("โหลดคลิปไม่สำเร็จ โปรดลองอีกครั้ง", "The video could not be loaded. Please try again."));
    }
  };

  const stopStoryClip = () => {
    window.clearTimeout(playbackTimerRef.current);
    playbackTimerRef.current = null;
    const video = videoRef.current;
    if (video) {
      video.pause();
      if (video.readyState >= 1) video.currentTime = 0;
    }
    window.speechSynthesis?.cancel();
    setIsPlaying(false);
    setIsNarrating(false);
  };

  const storyClip = (
    <div className="mt-10 overflow-hidden rounded-[2rem] bg-[hsl(141_24%_12%)] shadow-[0_24px_70px_-38px_rgba(12,28,18,0.65)]">
      <div className="relative aspect-video overflow-hidden">
        <video
          ref={videoRef}
          src={STORY_VIDEO_URL}
          poster={STUDIO_IMAGE}
          preload="metadata"
          muted
          playsInline
          loop
          aria-label={pick("คลิปประกอบเรื่องราวการปลูกต้นไม้", "Illustrative gardening footage")}
          className="h-full w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-5 text-white sm:flex-row sm:items-end sm:justify-between sm:p-7">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/70">
              GREEN NOOK · {pick("เรื่องราว 30 วินาที", "A 30-SECOND STORY")}
            </p>
            <h2 className="mt-1 font-heading text-lg font-semibold sm:text-xl">
              {pick("ปลูกมุมเล็ก ๆ ให้เติบโตได้จริง", "Helping small spaces grow")}
            </h2>
            <p className="mt-1 text-[11px] text-white/75">
              {pick("คลิปดอกไม้ประกอบเรื่องราว", "Illustrative flower footage")}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={toggleStoryClip}
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-white px-4 text-[12px] font-semibold text-[hsl(141_24%_18%)] transition-colors hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 fill-current" />}
              {isPlaying ? pick("หยุดคลิป", "Stop clip") : pick("ชมพร้อมเสียงบรรยาย", "Play with narration")}
            </button>
            <span className="rounded-lg border border-white/30 bg-black/20 px-2.5 py-2 text-[11px] font-medium tabular-nums text-white">
              00:30
            </span>
          </div>
        </div>
      </div>

      <div className="grid gap-4 bg-card p-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start sm:p-6">
        <div>
          <p className="flex items-center gap-2 text-[12px] font-medium text-primary">
            <Volume2 className="h-4 w-4" />
            {isNarrating
              ? pick("กำลังเล่นเสียงบรรยาย", "Narration is playing")
              : pick("เสียงบรรยายและบทถอดเสียง", "Voice-over and transcript")}
          </p>
          <p className="mt-2 text-[13px] leading-relaxed text-foreground/75">{narration}</p>
          {playbackError && <p role="status" className="mt-2 text-[11px] text-accent">{playbackError}</p>}
        </div>
        <div className="flex flex-col gap-1 text-[11px] leading-relaxed text-muted-foreground sm:text-right">
          <a
            href={STORY_VIDEO_SOURCE}
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-4 hover:text-foreground"
          >
            {pick("ที่มาคลิป: MDN · CC0", "Footage: MDN sample · CC0")}
          </a>
          <a
            href="https://creativecommons.org/publicdomain/zero/1.0/"
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-4 hover:text-foreground"
          >
            {pick("ใบอนุญาต CC0", "CC0 license")}
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <div>
      <GreenNookScrollStory />

      <div className="container-page py-12 sm:py-16">
        <header className="max-w-2xl">
          <p className="eyebrow">{pick("เกี่ยวกับเรา", "About us")}</p>
          <h1 className="mt-3 font-heading text-[1.9rem] font-semibold leading-tight sm:text-[2.6rem]">
            {pick("เรื่องของ Green Nook", "The Green Nook story")}
          </h1>
          <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-foreground/80">
            {brandStory.map((paragraph, index) => (
              <p key={index}>{pick(paragraph)}</p>
            ))}
          </div>
        </header>

        <section className="mt-14">
          <h2 className="font-heading text-xl font-semibold sm:text-2xl">{pick("สิ่งที่เรายึดถือ", "What we stand for")}</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {values.map((value, index) => (
              <Reveal key={value.titleEn} delay={index * 60}>
                <div className="h-full rounded-2xl border border-border/70 bg-card p-6">
                  <span className="font-heading text-sm text-primary">0{index + 1}</span>
                  <h3 className="mt-2 font-heading text-base font-medium">{pick(value.title, value.titleEn)}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{pick(value.text, value.textEn)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <h2 className="font-heading text-xl font-semibold sm:text-2xl">{pick("ทีมงาน", "The team")}</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {team.map((person) => (
              <div key={person.nameEn} className="flex items-center gap-4 rounded-2xl border border-border/70 bg-card p-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-secondary font-heading text-base font-medium text-primary">
                  {pick(person.initials, person.initialsEn)}
                </span>
                <div>
                  <p className="font-heading text-[15px] font-medium">{pick(person.name, person.nameEn)}</p>
                  <p className="mt-0.5 text-[13px] leading-relaxed text-muted-foreground">{pick(person.role, person.roleEn)}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="container-page pb-12 sm:pb-16">
        {storyClip}
      </div>

      <Reviews count={6} title={pick("รีวิวจากลูกค้า 6 ใบ", "Six customer reviews")} />

      <div className="container-page pb-16 pt-4 text-center">
        <Link
          to="/shop"
          className="inline-flex h-12 items-center gap-2 rounded-xl bg-primary px-6 text-[15px] font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          {pick("ไปเลือกต้นไม้", "Browse the plants")}
          <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
        </Link>
      </div>
    </div>
  );
}