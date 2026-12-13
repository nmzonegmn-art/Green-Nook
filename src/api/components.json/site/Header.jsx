import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, ShoppingBag, X, Leaf, User } from "lucide-react";
import { useCart } from "@/components/site/CartContext";
import { useLang } from "@/lib/i18n";
import { useAuth } from "@/lib/AuthContext";
import { cn } from "@/lib/utils";
import { SiteMusicToggle } from "@/components/site/SiteMusic";

const NAV = [
  { to: "/home", th: "หน้าแรก", en: "Home" },
  { to: "/shop", th: "สินค้า", en: "Shop" },
  { to: "/membership", th: "แพ็กเกจสมาชิก", en: "Membership" },
  { to: "/leaderboard", th: "อันดับสมาชิก", en: "Leaderboard" },
  { to: "/quiz", th: "หาต้นไม้ที่ใช่", en: "Find your plant" },
  { to: "/account", th: "บัญชีของฉัน", en: "My account" },
  { to: "/about", th: "เกี่ยวกับเรา", en: "About" },
  { to: "/contact", th: "ติดต่อ", en: "Contact" },
];

function LangSwitch() {
  const { lang, setLang } = useLang();
  return (
    <div className="flex items-center rounded-full border border-border bg-card p-0.5 text-[11px] font-semibold">
      {[
        { id: "th", label: "TH" },
        { id: "en", label: "EN" },
      ].map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => setLang(item.id)}
          aria-pressed={lang === item.id}
          className={cn(
            "rounded-full px-2 py-1 transition-colors",
            lang === item.id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
          )}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}

export default function Header() {
  const { count } = useCart();
  const { pick } = useLang();
  const { user, isAuthenticated, isLoadingAuth, navigateToLogin } = useAuth();
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/90 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-3 lg:h-20">
        <Link to="/home" className="flex shrink-0 items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Leaf className="h-4.5 w-4.5" strokeWidth={1.75} />
          </span>
          <span className="font-heading text-lg font-semibold tracking-tight">Green Nook</span>
        </Link>

        <nav className="hidden items-center gap-0.5 min-[1200px]:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "rounded-full px-2.5 py-2 text-[13px] text-muted-foreground transition-colors hover:bg-secondary/70 hover:text-foreground",
                pathname === item.to && "bg-secondary/80 font-medium text-foreground"
              )}
            >
              {pick(item.th, item.en)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <div className="hidden sm:block">
            <LangSwitch />
          </div>

          <SiteMusicToggle />

          {isLoadingAuth ? null : isAuthenticated ? (
            <Link
              to="/account"
              className="hidden h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-secondary/70 sm:flex"
              aria-label={pick("บัญชีของฉัน", "My account")}
              title={user?.full_name || user?.email || pick("บัญชีของฉัน", "My account")}
            >
              <User className="h-5 w-5" strokeWidth={1.6} />
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => navigateToLogin()}
              className="hidden h-10 items-center rounded-full border border-border bg-card px-4 text-[13px] font-medium transition-colors hover:bg-secondary/70 sm:inline-flex"
            >
              {pick("เข้าสู่ระบบ", "Sign in")}
            </button>
          )}

          <Link
            to="/cart"
            className="relative flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-secondary/70"
            aria-label={pick(`ตะกร้าสินค้า ${count} ชิ้น`, `Cart, ${count} items`)}
          >
            <ShoppingBag className="h-5 w-5" strokeWidth={1.6} />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[11px] font-semibold text-accent-foreground">
                {count}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-secondary/70 min-[1200px]:hidden"
            aria-label={pick("เปิดเมนู", "Open menu")}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" strokeWidth={1.6} /> : <Menu className="h-5 w-5" strokeWidth={1.6} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border/60 bg-background min-[1200px]:hidden">
          <nav className="container-page flex flex-col py-2">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "border-b border-border/40 py-3.5 text-[15px] last:border-0",
                  pathname === item.to ? "font-medium text-primary" : "text-foreground/80"
                )}
              >
                {pick(item.th, item.en)}
              </Link>
            ))}

            <div className="flex items-center justify-between gap-3 py-3.5">
              <LangSwitch />
              {isLoadingAuth ? null : isAuthenticated ? (
                <Link to="/account" className="text-[14px] font-medium text-primary">
                  {pick("บัญชีของฉัน", "My account")}
                </Link>
              ) : (
                <button type="button" onClick={() => navigateToLogin()} className="text-[14px] font-medium text-primary">
                  {pick("เข้าสู่ระบบ / สมัครสมาชิก", "Sign in / Sign up")}
                </button>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}