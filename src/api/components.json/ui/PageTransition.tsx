import { useLayoutEffect, useRef, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { gsap } from "gsap";
import { useLang } from "@/lib/i18n";
import { LumaSpin } from "@/components/ui/luma-spin";
import "./page-transition.css";

export function PageTransition() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const { pick } = useLang();
  const previousPath = useRef(pathname);
  const [visible, setVisible] = useState(true);
  const [transitionId, setTransitionId] = useState(0);
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(false);
      return;
    }

    setVisible(true);
    setTransitionId((id) => id + 1);
  }, [pathname]);

  useLayoutEffect(() => {
    const overlay = overlayRef.current;
    const content = contentRef.current;
    const progress = progressRef.current;
    if (!visible || !overlay || !content || !progress) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(false);
      return;
    }

    const context = gsap.context(() => {
      gsap.set(overlay, {
        autoAlpha: 0,
        backdropFilter: "blur(0px) saturate(1) brightness(1)",
        pointerEvents: "auto",
      });
      gsap.set(content, { autoAlpha: 0, y: 8, scale: 0.98 });
      gsap.set(progress, { scaleX: 0 });

      const timeline = gsap.timeline({
        onComplete: () => setVisible(false),
      });

      timeline
        .to(overlay, {
          autoAlpha: 1,
          backdropFilter: "blur(11px) saturate(0.82) brightness(0.96)",
          duration: 0.34,
          ease: "power2.out",
        })
        .to(content, { autoAlpha: 1, y: 0, scale: 1, duration: 0.28, ease: "power3.out" }, "-=0.08")
        .to(progress, { scaleX: 1, duration: 0.46, ease: "sine.inOut" }, "-=0.08")
        .to(content, { autoAlpha: 0, y: -4, duration: 0.18, ease: "power2.in", delay: 0.08 })
        .to(
          overlay,
          {
            autoAlpha: 0,
            backdropFilter: "blur(0px) saturate(1) brightness(1)",
            duration: 0.4,
            ease: "power2.inOut",
          },
          "-=0.06",
        );
    }, overlay);

    return () => context.revert();
  }, [transitionId, visible]);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      className="gn-page-transition"
      role="status"
      aria-live="polite"
      aria-label={pick("กำลังเปลี่ยนหน้า", "Loading page")}
    >
      <div ref={contentRef} className="gn-page-transition__content">
        <span className="gn-page-transition__brand">GREEN NOOK</span>
        <LumaSpin />
        <span className="gn-page-transition__message">
          {pick("กำลังเตรียมมุมสีเขียวของคุณ", "Growing your green nook")}
        </span>
        <span className="gn-page-transition__track" aria-hidden="true">
          <span ref={progressRef} />
        </span>
      </div>
    </div>
  );
}
