import { createContext, useContext, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { useRouterState } from "@tanstack/react-router";
import { useLang } from "@/lib/i18n";

const SiteMusicContext = createContext(null);

export function SiteMusicProvider({ children }) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    setFailed(false);

    if (!audio.paused) {
      audio.pause();
      return;
    }

    try {
      await audio.play();
    } catch {
      setPlaying(false);
      setFailed(true);
    }
  };

  return (
    <SiteMusicContext.Provider value={{ playing, toggle, failed }}>
      {children}
      <audio
        ref={audioRef}
        src="/audio/greennook-loop.mp4"
        loop
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => {
          setPlaying(false);
          setFailed(true);
        }}
      />
    </SiteMusicContext.Provider>
  );
}

export function SiteMusicToggle({ className, showLabel = false, buttonRef }) {
  const context = useContext(SiteMusicContext);
  if (!context) throw new Error("SiteMusicToggle must be used inside SiteMusicProvider");
  const { playing, toggle, failed } = context;
  const { pick } = useLang();

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        className={className || "flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-secondary/70"}
        aria-label={pick(playing ? "ปิดเพลง" : "เปิดเพลง", playing ? "Turn music off" : "Turn music on")}
        aria-pressed={playing}
        title={pick(playing ? "ปิดเพลง" : "เปิดเพลง", playing ? "Turn music off" : "Turn music on")}
        onClick={() => void toggle()}
      >
        {playing ? <Volume2 className="h-4 w-4" strokeWidth={1.7} aria-hidden /> : <VolumeX className="h-4 w-4" strokeWidth={1.7} aria-hidden />}
        <span className={showLabel ? undefined : "sr-only"}>
          {pick(playing ? "เพลงกำลังเล่น" : "เปิดเพลง", playing ? "Music on" : "Turn music on")}
        </span>
      </button>
      {failed && (
        <span role="status" className="sr-only">
          {pick("เล่นเพลงไม่สำเร็จ โปรดลองอีกครั้ง", "Music could not be played. Please try again.")}
        </span>
      )}
    </>
  );
}

export function GlobalMusicToggle() {
  const isOnPageWithExistingToggle = useRouterState({
    select: (state) =>
      state.location.pathname === "/" ||
      state.matches.some((match) => match.routeId === "/_site"),
  });

  if (isOnPageWithExistingToggle) return null;

  return (
    <div className="fixed right-4 top-4 z-[70] rounded-full border border-border bg-background/90 shadow-sm backdrop-blur">
      <SiteMusicToggle />
    </div>
  );
}
