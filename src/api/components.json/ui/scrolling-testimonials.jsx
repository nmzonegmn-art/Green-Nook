import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = (event) => setReduced(event.matches);

    setReduced(mediaQuery.matches);
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  return reduced;
}

function nameInitials(name) {
  const normalized = name.replace(/^คุณ\s*/, "").trim();
  if (/[ก-๙]/.test(normalized)) return Array.from(normalized)[0] || "";
  return normalized
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0] || "")
    .join("")
    .toUpperCase();
}

function nameHue(name) {
  return name.split("").reduce((total, character) => total + character.charCodeAt(0), 0) % 360;
}

function StarRating({ rating }) {
  const filledStars = Math.max(0, Math.min(5, Math.round(rating)));

  return (
    <div role="img" aria-label={`${filledStars} out of 5 stars`} className="flex gap-0.5">
      {Array.from({ length: 5 }, (_, index) => (
        <svg key={index} className="h-3.5 w-3.5" viewBox="0 0 16 16" aria-hidden="true">
          <path
            d="M8 1.5 9.8 5.2l4.1.6-2.96 2.88.7 4.07L8 10.68l-3.64 1.07.7-4.07L2.1 5.8l4.1-.6z"
            fill={index < filledStars ? "#f59e0b" : "none"}
            stroke={index < filledStars ? "#f59e0b" : "rgba(148,163,184,0.5)"}
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
        </svg>
      ))}
    </div>
  );
}

function Avatar({ name, src, size }) {
  if (src) {
    return (
      <img
        src={src}
        alt=""
        aria-hidden="true"
        loading="lazy"
        style={{
          width: size,
          height: size,
          borderRadius: "50%",
          objectFit: "cover",
          flexShrink: 0,
        }}
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className="grid shrink-0 place-items-center rounded-full font-semibold text-white"
      style={{
        width: size,
        height: size,
        backgroundColor: `hsl(${nameHue(name)} 38% 38%)`,
        fontSize: Math.round(size * 0.36),
      }}
    >
      {nameInitials(name)}
    </span>
  );
}

function TestimonialCard({
  item,
  cardBackground,
  borderColor,
  textColor,
  mutedTextColor,
  avatarSize,
  showStars,
}) {
  return (
    <figure
      className="flex flex-col gap-3 rounded-2xl p-4 sm:p-5"
      style={{
        background: cardBackground,
        border: `1px solid ${borderColor}`,
        boxShadow: "0 1px 10px rgba(0,0,0,0.08), 0 0 0 1px rgba(255,255,255,0.25) inset",
      }}
    >
      {showStars && typeof item.rating === "number" && <StarRating rating={item.rating} />}

      <blockquote className="text-sm leading-relaxed sm:text-[15px]" style={{ color: textColor }}>
        “{item.quote}”
      </blockquote>

      <figcaption className="flex items-center gap-3 pt-0.5">
        <Avatar src={item.avatar} name={item.name} size={avatarSize} />
        <span className="min-w-0">
          <span className="block truncate text-sm font-semibold leading-snug" style={{ color: textColor }}>
            {item.name}
          </span>
          <span className="block truncate text-xs leading-snug" style={{ color: mutedTextColor }}>
            {item.role}
            {item.company ? ` · ${item.company}` : ""}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

function ScrollColumn({
  items,
  duration,
  reverse,
  pauseOnHover,
  cardBackground,
  borderColor,
  textColor,
  mutedTextColor,
  avatarSize,
  showStars,
}) {
  const [hovered, setHovered] = useState(false);
  const [documentVisible, setDocumentVisible] = useState(true);
  const [inViewport, setInViewport] = useState(true);
  const [loopDistance, setLoopDistance] = useState(0);
  const reducedMotion = usePrefersReducedMotion();
  const [cycles, setCycles] = useState(1);
  const viewportRef = useRef(null);
  const firstSetRef = useRef(null);
  const primarySequenceRef = useRef(null);

  useEffect(() => {
    const updateDocumentVisibility = () => setDocumentVisible(document.visibilityState === "visible");
    updateDocumentVisibility();
    document.addEventListener("visibilitychange", updateDocumentVisibility);
    return () => document.removeEventListener("visibilitychange", updateDocumentVisibility);
  }, []);

  useEffect(() => {
    if (!viewportRef.current || typeof IntersectionObserver === "undefined") return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setInViewport(entry.isIntersecting),
      { rootMargin: "200px 0px" },
    );
    observer.observe(viewportRef.current);
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    if (reducedMotion) {
      setCycles(1);
      setLoopDistance(0);
      return undefined;
    }

    const updateLayout = () => {
      const viewportHeight = viewportRef.current?.getBoundingClientRect().height ?? 0;
      const setHeight = firstSetRef.current?.getBoundingClientRect().height ?? 0;
      if (viewportHeight && setHeight) {
        const requiredCycles = Math.ceil((viewportHeight + 14) / (setHeight + 14));
        setCycles((current) => {
          const next = Math.max(1, Math.min(8, requiredCycles));
          return current === next ? current : next;
        });
      }

      const sequenceHeight = primarySequenceRef.current?.getBoundingClientRect().height ?? 0;
      setLoopDistance(sequenceHeight ? sequenceHeight + 14 : 0);
    };

    updateLayout();
    if (typeof ResizeObserver === "undefined") return undefined;

    const observer = new ResizeObserver(updateLayout);
    if (viewportRef.current) observer.observe(viewportRef.current);
    if (firstSetRef.current) observer.observe(firstSetRef.current);
    if (primarySequenceRef.current) observer.observe(primarySequenceRef.current);
    return () => observer.disconnect();
  }, [items, reducedMotion, cycles]);

  const renderSequence = (key, duplicated) => (
    <div
      key={key}
      ref={duplicated ? null : primarySequenceRef}
      aria-hidden={duplicated || undefined}
      className="flex flex-col"
      style={{ gap: 14 }}
    >
      {Array.from({ length: reducedMotion ? 1 : cycles }, (_, cycleIndex) => (
        <div
          key={cycleIndex}
          ref={!duplicated && cycleIndex === 0 ? firstSetRef : null}
          aria-hidden={duplicated || cycleIndex > 0 || undefined}
          className="flex flex-col"
          style={{ gap: 14 }}
        >
          {items.map((item, index) => (
            <TestimonialCard
              key={`${item.id}-${index}`}
              item={item}
              cardBackground={cardBackground}
              borderColor={borderColor}
              textColor={textColor}
              mutedTextColor={mutedTextColor}
              avatarSize={avatarSize}
              showStars={showStars}
            />
          ))}
        </div>
      ))}
    </div>
  );

  return (
    <div
      ref={viewportRef}
      className="h-full overflow-hidden"
      onMouseEnter={() => pauseOnHover && setHovered(true)}
      onMouseLeave={() => pauseOnHover && setHovered(false)}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 14,
          "--nexus-loop-distance": loopDistance ? `-${loopDistance}px` : "0px",
          animation: reducedMotion || !loopDistance
            ? "none"
            : `${reverse ? "nexus-st-rev" : "nexus-st-fwd"} ${duration}ms linear infinite`,
          animationPlayState: hovered || !documentVisible || !inViewport ? "paused" : "running",
          willChange: reducedMotion || !loopDistance ? "auto" : "transform",
        }}
      >
        {renderSequence("primary", false)}
        {!reducedMotion && renderSequence("duplicate", true)}
      </div>
    </div>
  );
}

export function ScrollingTestimonials({
  testimonials = [],
  columns = 3,
  speed = 35000,
  columnSpeeds,
  reverseColumns = [],
  pauseOnHover = true,
  showHeader = true,
  badge = "Testimonials",
  title = "What customers say",
  subtitle,
  backgroundColor = "hsl(var(--background))",
  cardBackground = "hsl(var(--card))",
  borderColor = "hsl(var(--border) / 0.75)",
  textColor = "hsl(var(--foreground))",
  mutedTextColor = "hsl(var(--muted-foreground))",
  avatarSize = 40,
  showStars = true,
  fadeMask = true,
  height = 680,
  className,
}) {
  const columnCount = Math.max(1, Math.min(3, Math.floor(columns)));
  const columnItems = useMemo(() => {
    const buckets = Array.from({ length: columnCount }, () => []);
    testimonials.forEach((testimonial, index) => buckets[index % columnCount].push(testimonial));
    return buckets;
  }, [testimonials, columnCount]);

  if (testimonials.length === 0) return null;

  return (
    <>
      <style>{`
        @keyframes nexus-st-fwd {
          from { transform: translateY(0); }
          to { transform: translateY(var(--nexus-loop-distance)); }
        }
        @keyframes nexus-st-rev {
          from { transform: translateY(var(--nexus-loop-distance)); }
          to { transform: translateY(0); }
        }
      `}</style>

      <section
        className={cn("relative w-full overflow-hidden py-16 sm:py-20", className)}
        style={{ background: backgroundColor }}
      >
        {showHeader && (
          <header className="relative z-10 mx-auto mb-10 max-w-2xl px-4 text-center sm:mb-14">
            {badge && (
              <span
                className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-primary"
                style={{ letterSpacing: /[ก-๙]/.test(badge) ? 0 : undefined }}
              >
                {badge}
              </span>
            )}
            {title && (
              <h2 className="mt-3 text-balance font-heading text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: textColor }}>
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-4 text-balance text-base leading-relaxed" style={{ color: mutedTextColor }}>
                {subtitle}
              </p>
            )}
          </header>
        )}

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {fadeMask && (
            <>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-10 h-28"
                style={{ background: `linear-gradient(to bottom, ${backgroundColor} 0%, transparent 100%)` }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28"
                style={{ background: `linear-gradient(to top, ${backgroundColor} 0%, transparent 100%)` }}
              />
            </>
          )}

          <div
            className={cn(
              "grid gap-4 overflow-hidden",
              columnCount === 1 && "grid-cols-1",
              columnCount === 2 && "grid-cols-1 md:grid-cols-2",
              columnCount === 3 && "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
            )}
            style={{ height }}
          >
            {columnItems.map((items, index) => {
              const columnDuration = columnSpeeds?.[index] ?? speed * (1 + index * 0.22);
              return (
                <div
                  key={index}
                  className={cn(
                    "h-full",
                    index === 1 && "hidden md:block",
                    index === 2 && "hidden lg:block",
                  )}
                >
                  <ScrollColumn
                    items={items}
                    duration={columnDuration}
                    reverse={reverseColumns[index] ?? false}
                    pauseOnHover={pauseOnHover}
                    cardBackground={cardBackground}
                    borderColor={borderColor}
                    textColor={textColor}
                    mutedTextColor={mutedTextColor}
                    avatarSize={avatarSize}
                    showStars={showStars}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

export default ScrollingTestimonials;
