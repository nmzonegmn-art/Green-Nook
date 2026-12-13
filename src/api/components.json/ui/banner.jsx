import { useCallback, useEffect, useState } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export function Banner({
  id,
  variant = "normal",
  changeLayout = true,
  message,
  height = "3rem",
  className,
  children,
  closeLabel = "Close announcement",
  style,
  ...props
}) {
  const [open, setOpen] = useState(true);
  const storageKey = id ? `banner-${id}` : undefined;

  useEffect(() => {
    if (storageKey) setOpen(localStorage.getItem(storageKey) !== "true");
  }, [storageKey]);

  const onClose = useCallback(() => {
    setOpen(false);
    if (storageKey) localStorage.setItem(storageKey, "true");
  }, [storageKey]);

  return (
    <div
      id={id}
      {...props}
      aria-live="polite"
      aria-hidden={!open}
      style={{ ...style, height: open ? height : 0 }}
      className={cn(
        "relative isolate sticky top-0 z-40 flex flex-row items-center justify-center overflow-hidden bg-secondary px-4 text-center text-sm font-medium transition-[height,opacity] duration-300 motion-reduce:transition-none",
        variant === "rainbow" && "bg-background",
        !open && "pointer-events-none opacity-0",
        className,
      )}
    >
      {changeLayout && open ? (
        <style>{`:root { --banner-height: ${height}; }`}</style>
      ) : null}
      {variant === "rainbow" ? <RainbowLayer /> : null}
      <span className="relative z-10">{message || children}</span>
      {id ? (
        <button
          type="button"
          aria-label={closeLabel}
          onClick={onClose}
          className={cn(
            buttonVariants({
              variant: "ghost",
              size: "icon",
              className: "absolute end-2 top-1/2 z-10 -translate-y-1/2 text-muted-foreground",
            }),
          )}
        >
          <X className="h-4 w-4" />
        </button>
      ) : null}
    </div>
  );
}

function RainbowLayer() {
  return (
    <>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 rainbow-banner-gradient-1" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 rainbow-banner-gradient-2" />
    </>
  );
}
