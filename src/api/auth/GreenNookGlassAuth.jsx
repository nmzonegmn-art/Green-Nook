import { useId, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Leaf, Mail, UserRound } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import SpotlightRevealHero from "@/components/ui/spotlight-reveal-hero";
import { useLang } from "@/lib/i18n";
import { safeReturnTo } from "@/lib/authReturnTo";
import "./green-nook-glass-auth.css";

export function GreenNookGlassAuth() {
  const { login } = useAuth();
  const { pick } = useLang();
  const [mode, setMode] = useState("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const nameId = useId();
  const emailId = useId();
  const returnTo = safeReturnTo();

  function submit(event) {
    event.preventDefault();
    if (busy) return;

    const normalizedEmail = email.trim().toLowerCase();
    const normalizedName = name.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      setError(pick("กรุณากรอกอีเมลให้ถูกต้อง", "Please enter a valid email address."));
      return;
    }
    if (mode === "signup" && !normalizedName) {
      setError(pick("กรุณากรอกชื่อ", "Please enter your name."));
      return;
    }

    setBusy(true);
    setError("");
    try {
      login(normalizedEmail, normalizedName || normalizedEmail.split("@")[0]);
      window.location.assign(returnTo === "/" ? "/home" : returnTo);
    } catch {
      setBusy(false);
      setError(pick(
        "บันทึกโปรไฟล์ไม่สำเร็จ กรุณาลองอีกครั้ง",
        "We couldn't save your profile. Please try again."
      ));
    }
  }

  function switchMode() {
    setMode((current) => current === "signin" ? "signup" : "signin");
    setError("");
  }

  function moveLight(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--light-x", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--light-y", `${event.clientY - rect.top}px`);
  }

  const isSignup = mode === "signup";

  return (
    <main className="gn-auth-page">
      <div className="gn-auth-backdrop" aria-hidden="true">
        <SpotlightRevealHero />
      </div>

      <div className="gn-auth-wrap">
        <Link to="/" className="gn-auth-brand" aria-label="Green Nook home">
          <span className="gn-auth-brand-mark"><Leaf aria-hidden="true" /></span>
          <span className="gn-auth-brand-name">
            <strong>GREEN NOOK</strong>
            <small>{pick("ต้นไม้สำหรับพื้นที่เล็ก", "PLANTS FOR SMALL SPACES")}</small>
          </span>
        </Link>

        <section
          className="gn-auth-card"
          data-glow-card
          aria-labelledby="gn-auth-title"
          onPointerMove={moveLight}
        >
          <div className="gn-auth-glass" aria-hidden="true" />
          <div className="gn-auth-content" key={mode}>
            <div className="gn-auth-heading">
              <span className="gn-auth-emblem"><Leaf aria-hidden="true" /></span>
              <p className="gn-auth-kicker">
                {pick("พื้นที่เล็ก ๆ ก็เขียวได้", "A LITTLE MORE GREEN")}
              </p>
              <h1 id="gn-auth-title">
                {isSignup
                  ? pick("สร้างโปรไฟล์", "Create your")
                  : pick("ยินดีต้อนรับ", "Welcome to")}
                <em>{isSignup ? " Green Nook" : " Green Nook"}</em>
              </h1>
              <p className="gn-auth-subtitle">
                {isSignup
                  ? pick("เริ่มต้นเลือกต้นไม้ที่เหมาะกับพื้นที่ของคุณ", "Create a local profile to find plants for your space.")
                  : pick("เข้าสู่โปรไฟล์ของคุณเพื่อเลือกต้นไม้ที่ใช่", "Continue to your profile and find your perfect plants.")}
              </p>
            </div>

            <form className="gn-auth-form" onSubmit={submit}>
              {isSignup && (
                <div className="gn-auth-field">
                  <label htmlFor={nameId}>{pick("ชื่อ", "Name")}</label>
                  <div className="gn-auth-input-wrap">
                    <UserRound aria-hidden="true" />
                    <input
                      id={nameId}
                      name="name"
                      autoComplete="name"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder={pick("ชื่อของคุณ", "Your name")}
                      required
                      disabled={busy}
                    />
                  </div>
                </div>
              )}
              <div className="gn-auth-field">
                <label htmlFor={emailId}>{pick("อีเมล", "Email address")}</label>
                <div className="gn-auth-input-wrap">
                  <Mail aria-hidden="true" />
                  <input
                    id={emailId}
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.com"
                    required
                    disabled={busy}
                  />
                </div>
              </div>

              {error && <p className="gn-auth-error" role="alert">{error}</p>}

              <button className="gn-auth-submit" type="submit" disabled={busy}>
                <span>
                  {busy
                    ? pick("กำลังดำเนินการ…", "Please wait…")
                    : isSignup
                      ? pick("สร้างโปรไฟล์", "Create profile")
                      : pick("เข้าสู่ Green Nook", "Continue to Green Nook")}
                </span>
                <ArrowRight aria-hidden="true" />
              </button>
            </form>

            <p className="gn-auth-switch">
              {isSignup
                ? pick("มีโปรไฟล์ในเครื่องนี้แล้ว?", "Already have a profile here?")
                : pick("ยังไม่มีโปรไฟล์?", "New to this browser?")}
              {" "}
              <button type="button" onClick={switchMode} disabled={busy}>
                {isSignup ? pick("เข้าสู่ระบบ", "Sign in") : pick("สร้างโปรไฟล์", "Create one")}
              </button>
            </p>
          </div>
        </section>

        <p className="gn-auth-notice">
          {pick(
            "โหมดตัวอย่าง: โปรไฟล์จะอยู่ในเบราว์เซอร์เครื่องนี้เท่านั้น ไม่มีการยืนยันตัวตนหรือรหัสผ่าน",
            "Local preview: your profile stays in this browser. No password or identity verification is used."
          )}
        </p>
        <Link to="/" className="gn-auth-back">
          {pick("กลับไปหน้าแรก", "Back to Green Nook")}
        </Link>
      </div>
    </main>
  );
}
