import { useId, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, BadgePercent, Check, Coins, Gift, Leaf, Mail, ShieldCheck, Sparkles, Star, UserRound, WalletCards } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useAuth } from "@/lib/AuthContext";
import { useLang } from "@/lib/i18n";
import { safeReturnTo } from "@/lib/authReturnTo";
import { saveLocalMembership, saveLocalSubscriber } from "@/lib/localStore";
import "./green-nook-membership.css";

const PLANS = [
  {
    id: "sprout",
    monthly: 0,
    yearly: 0,
    nameTh: "ต้นกล้า",
    nameEn: "Sprout",
    descriptionTh: "เริ่มต้นดูแลต้นไม้ของคุณ",
    descriptionEn: "Start caring for your plants",
    featuresTh: ["บันทึกต้นไม้ 3 ต้น", "คู่มือดูแลพื้นฐาน", "โบนัสเงินฝาก 5%", "ส่วนลดต้นไม้ประจำฤดูกาล 3%"],
    featuresEn: ["Save up to 3 plants", "Basic care guides", "5% wallet top-up bonus", "3% seasonal plant discount"],
  },
  {
    id: "grove",
    monthly: 149,
    yearly: 119,
    popular: true,
    nameTh: "สวนเขียว",
    nameEn: "Green Grove",
    descriptionTh: "สำหรับคนรักต้นไม้จริงจัง",
    descriptionEn: "For dedicated plant lovers",
    featuresTh: ["บันทึกต้นไม้ไม่จำกัด", "การแจ้งเตือนดูแลอัตโนมัติ", "โบนัสเงินฝาก 8%", "ส่วนลดสินค้าและกิจกรรมพิเศษ 8%"],
    featuresEn: ["Unlimited plant collection", "Automatic care reminders", "8% wallet top-up bonus", "8% member shop & event offer"],
  },
  {
    id: "canopy",
    monthly: 299,
    yearly: 239,
    nameTh: "เรือนยอด",
    nameEn: "Canopy",
    descriptionTh: "ดูแลสวนเล็กในบ้านอย่างใกล้ชิด",
    descriptionEn: "A complete home garden care plan",
    featuresTh: ["ทุกสิทธิ์ในสวนเขียว", "โบนัสเงินฝาก 12%", "ส่วนลดพรีเมียมสูงสุด 12%", "สิทธิ์ปรึกษาและของรางวัลสมาชิก"],
    featuresEn: ["Everything in Green Grove", "12% wallet top-up bonus", "Up to 12% premium discount", "Priority consultation & seasonal rewards"],
  },
];

export function GreenNookMembership() {
  const { login } = useAuth();
  const { pick } = useLang();
  const reduceMotion = useReducedMotion();
  const nameId = useId();
  const emailId = useId();
  const [yearly, setYearly] = useState(true);
  const [selected, setSelected] = useState("grove");
  const [signupOpen, setSignupOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const returnTo = safeReturnTo();

  function openSignup(planId) {
    setSelected(planId);
    setError("");
    setSignupOpen(true);
  }

  function submit(event) {
    event.preventDefault();
    if (busy) return;
    const normalizedEmail = email.trim().toLowerCase();
    const normalizedName = name.trim();
    if (!normalizedName) {
      setError(pick("กรุณากรอกชื่อ", "Please enter your name"));
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      setError(pick("กรุณากรอกอีเมลให้ถูกต้อง", "Please enter a valid email address"));
      return;
    }
    setBusy(true);
    try {
      const plan = PLANS.find((item) => item.id === selected);
      login(normalizedEmail, normalizedName);
      saveLocalSubscriber(normalizedEmail);
      saveLocalMembership(normalizedEmail, plan?.nameEn || "Sprout", yearly ? "yearly" : "monthly");
      window.location.assign(returnTo === "/" ? "/home" : returnTo);
    } catch {
      setBusy(false);
      setError(pick("ไม่สามารถสร้างสมาชิกได้ กรุณาลองอีกครั้ง", "We couldn't create your membership. Please try again."));
    }
  }

  function tiltCard(event) {
    if (reduceMotion) return;
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.setProperty("--gn-tilt-x", `${py * -7}deg`);
    card.style.setProperty("--gn-tilt-y", `${px * 9}deg`);
    card.style.setProperty("--gn-glare-x", `${event.clientX - rect.left}px`);
    card.style.setProperty("--gn-glare-y", `${event.clientY - rect.top}px`);
  }

  function resetTilt(event) {
    event.currentTarget.style.setProperty("--gn-tilt-x", "0deg");
    event.currentTarget.style.setProperty("--gn-tilt-y", "0deg");
    event.currentTarget.style.setProperty("--gn-glare-x", "50%");
    event.currentTarget.style.setProperty("--gn-glare-y", "15%");
  }

  return (
    <main className="gn-membership-page">
      <div className="gn-membership-backdrop" aria-hidden="true" />
      <div className="gn-membership-grain" aria-hidden="true" />

      <header className="gn-membership-header">
        <Link to="/" className="gn-membership-brand" aria-label="Green Nook home">
          <span><Leaf aria-hidden="true" /></span>
          <strong>GREEN NOOK</strong>
        </Link>
        <Link to="/login" className="gn-membership-login">
          {pick("มีบัญชีอยู่แล้ว", "Already a member")}
          <ArrowRight aria-hidden="true" />
        </Link>
      </header>

      <section className="gn-membership-shell" aria-labelledby="membership-title">
        <motion.div
          className="gn-membership-heading"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <p><Sparkles aria-hidden="true" /> {pick("GREEN NOOK MEMBERSHIP", "GREEN NOOK MEMBERSHIP")}</p>
          <h1 id="membership-title">
            {pick("ปลูกง่ายขึ้น", "Grow with")} <em>{pick("ในทุกพื้นที่", "a little more ease")}</em>
          </h1>
          <span>{pick("เลือกแผนที่เข้ากับการดูแลต้นไม้ของคุณ", "Choose the right care plan for your indoor garden.")}</span>
        </motion.div>

        <div className="gn-membership-billing" role="group" aria-label={pick("เลือกช่วงการชำระ", "Billing period")}>
          <button type="button" className={!yearly ? "is-active" : ""} onClick={() => setYearly(false)}>
            {pick("รายเดือน", "Monthly")}
          </button>
          <button type="button" className={yearly ? "is-active" : ""} onClick={() => setYearly(true)}>
            {pick("รายปี", "Yearly")}
            <small>{pick("ประหยัด 20%", "Save 20%")}</small>
          </button>
        </div>

        <div className="gn-membership-grid">
          {PLANS.map((plan, index) => {
            const price = yearly ? plan.yearly : plan.monthly;
            const isSelected = selected === plan.id;
            return (
              <motion.article
                key={plan.id}
                className={`gn-plan-card${plan.popular ? " is-popular" : ""}${isSelected ? " is-selected" : ""}`}
                initial={reduceMotion ? false : { opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reduceMotion ? 0 : 0.18 + index * 0.09, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                onPointerMove={tiltCard}
                onPointerLeave={resetTilt}
              >
                {plan.popular && <div className="gn-plan-popular">{pick("แนะนำ", "Most loved")}</div>}
                <div className="gn-plan-glare" aria-hidden="true" />
                <header>
                  <p>{pick(plan.descriptionTh, plan.descriptionEn)}</p>
                  <h2>{pick(plan.nameTh, plan.nameEn)}</h2>
                  <div className="gn-plan-price" aria-live="polite">
                    {price === 0 ? (
                      <strong>{pick("ฟรี", "Free")}</strong>
                    ) : (
                      <>
                        <strong><small>฿</small>{price}</strong>
                        <span>{pick(" / เดือน", " / month")}</span>
                      </>
                    )}
                  </div>
                  {price > 0 && (
                    <p className="gn-plan-billed">
                      {yearly ? pick("คิดตามราคาปีละ ฿", "Billed yearly at ฿") + price * 12 : pick("ชำระรายเดือน", "Billed monthly")}
                    </p>
                  )}
                </header>
                <ul>
                  {(pick(plan.featuresTh, plan.featuresEn)).map((feature) => (
                    <li key={feature}><span><Check aria-hidden="true" /></span>{feature}</li>
                  ))}
                </ul>
                <button type="button" className="gn-plan-cta" onClick={() => openSignup(plan.id)}>
                  <span>{price === 0 ? pick("เริ่มต้นฟรี", "Start free") : pick("สมัครสมาชิก", "Join now")}</span>
                  <ArrowRight aria-hidden="true" />
                </button>
              </motion.article>
            );
          })}
        </div>

        <p className="gn-membership-trust"><ShieldCheck aria-hidden="true" /> {pick("ทดลองใช้งานได้ทันที • ยกเลิกได้ทุกเวลา", "Instant access • Cancel anytime")}</p>

        <section className="gn-member-value" aria-labelledby="member-value-title">
          <motion.div
            className="gn-member-value-heading"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <p>{pick("สิทธิ์ที่คุ้มกว่าแค่คำแนะนำ", "More than a care guide")}</p>
            <h2 id="member-value-title">{pick("ทุกแพ็กเกจมีสิ่งพิเศษให้คุณ", "Every plan grows with you")}</h2>
          </motion.div>

          <div className="gn-member-benefits">
            {[
              {
                icon: WalletCards,
                kickerTh: "โบนัสเครดิต",
                kickerEn: "WALLET BONUS",
                titleTh: "เติมเครดิตรับเพิ่ม",
                titleEn: "Top up and grow",
                textTh: "รับโบนัสเงินฝาก 5–12% ทันที ทั้งตอนเติมเครดิตและประจำเดือน",
                textEn: "Get an instant 5–12% wallet bonus whenever you top up.",
                accent: "5–12%",
              },
              {
                icon: BadgePercent,
                kickerTh: "ส่วนลดต้นไม้",
                kickerEn: "PLANT PERKS",
                titleTh: "เดือนไหนก็มีดีล",
                titleEn: "A better deal",
                textTh: "สมาชิกได้รับส่วนลดต้นไม้ อุปกรณ์ และ Plant Kit ตามระดับแพ็กเกจ",
                textEn: "Members unlock plant, accessory and Plant Kit deals by plan level.",
                accent: "3–12%",
              },
              {
                icon: Gift,
                kickerTh: "ของขวัญสมาชิก",
                kickerEn: "SEASONAL GIFTS",
                titleTh: "รางวัลประจำฤดู",
                titleEn: "Seasonal rewards",
                textTh: "รับของขวัญเล็ก ๆ สำหรับแคมเปญหน้าร้อน หน้าหนาว และอีเวนต์พิเศษ",
                textEn: "Receive seasonal surprises for summer, winter and member events.",
                accent: "4×",
              },
              {
                icon: Coins,
                kickerTh: "สิทธิ์สะสม",
                kickerEn: "MEMBER VALUE",
                titleTh: "ใช้ได้จริงทุกการซื้อ",
                titleEn: "Value on every order",
                textTh: "ครอบครัวคนเขียวได้รับสิทธิ์ล็อกดีลก่อนใครและเครดิตคืนสำหรับการสั่งซื้อ",
                textEn: "Lock in deals early and earn order credit as part of the Green Nook family.",
                accent: "ทุกเดือน",
              },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.article
                  key={item.kickerEn}
                  initial={reduceMotion ? false : { opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ delay: reduceMotion ? 0 : index * 0.08, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="gn-member-benefit-top">
                    <span><Icon aria-hidden="true" /></span>
                    <strong>{item.accent}</strong>
                  </div>
                  <p>{pick(item.kickerTh, item.kickerEn)}</p>
                  <h3>{pick(item.titleTh, item.titleEn)}</h3>
                  <span>{pick(item.textTh, item.textEn)}</span>
                </motion.article>
              );
            })}
          </div>
        </section>

        <section className="gn-member-stories" aria-labelledby="member-stories-title">
          <motion.div
            className="gn-member-stories-heading"
            initial={reduceMotion ? false : { opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
          >
            <p>{pick("เหตุผลที่สมาชิกเลือกอยู่ต่อ", "Why members stay")}</p>
            <h2 id="member-stories-title">{pick("ประสบการณ์จากคนรักต้นไม้", "From the Green Nook community")}</h2>
          </motion.div>

          <div className="gn-member-story-grid">
            {[
              {
                nameTh: "คุณแพรว",
                nameEn: "Praew",
                planTh: "สมาชิกสวนเขียว",
                planEn: "Green Grove member",
                quoteTh: "โบนัสเติมเครดิตทำให้สะสมต้นไม้ใหม่ได้คุ้มกว่าที่คิด ส่วนแจ้งเตือนช่วยลดต้นไม้เหี่ยวจากเดิมมาก",
                quoteEn: "The top-up bonus made adding plants much better value, and care reminders saved several plants from drying out.",
              },
              {
                nameTh: "คุณมิน",
                nameEn: "Min",
                planTh: "สมาชิกเรือนยอด",
                planEn: "Canopy member",
                quoteTh: "ส่วนลดประจำเดือนและของขวัญซีซันนัลน่าสนใจมาก ประโยชน์มีชัดกว่าค่าสมาชิก",
                quoteEn: "Monthly member deals and seasonal gifts feel tangible. The value is much clearer than just a basic discount.",
              },
              {
                nameTh: "คุณกาย",
                nameEn: "Kai",
                planTh: "สมาชิกสวนเขียว",
                planEn: "Green Grove member",
                quoteTh: "คำแนะนำแสงและความชื้นเห็นผลกับพืชบนชั้นโต๊ะเยอะ ดีใจที่มีใครดูแลหลังสั่งซื้อ",
                quoteEn: "The light and humidity tips changed how my desk plants grow. It feels good to have support after purchase.",
              },
              {
                nameTh: "คุณฝน",
                nameEn: "Fon",
                planTh: "สมาชิกต้นกล้า",
                planEn: "Sprout member",
                quoteTh: "เริ่มจากแพ็กฟรีได้ง่ายมาก แล้วค่อยอัปเกรดเมื่อพื้นที่ปลูกเพิ่มขึ้น ไม่รู้สึกโดนล็อก",
                quoteEn: "Starting free was simple, and upgrading when my plant shelf grew felt natural with no pressure.",
              },
              {
                nameTh: "คุณเต้",
                nameEn: "Tae",
                planTh: "สมาชิกเรือนยอด",
                planEn: "Canopy member",
                quoteTh: "สิทธิ์ปรึกษาและเครดิตคืนช่วยจริง ตอนเลือกต้นสำหรับห้องใหม่ได้ของที่เข้ากันพอดี",
                quoteEn: "Consultation access and member credit helped me choose plants that fit a new room perfectly.",
              },
              {
                nameTh: "คุณเมย์",
                nameEn: "May",
                planTh: "สมาชิกสวนเขียว",
                planEn: "Green Grove member",
                quoteTh: "ส่วนลดกับรายการต้นไม้ประจำฤดูมีประโยชน์จริง ตอนเติมเครดิตก็ได้โบนัสทุกครั้ง",
                quoteEn: "Seasonal plant deals are genuinely useful, and every wallet top-up earns a member bonus.",
              },
            ].map((story, index) => (
              <motion.article
                key={story.nameEn}
                initial={reduceMotion ? false : { opacity: 0, y: 24, rotate: index === 1 ? 1 : -1 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: reduceMotion ? 0 : index * 0.1, duration: 0.62, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="gn-member-stars" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((star) => <Star key={star} aria-hidden="true" />)}
                </div>
                <blockquote>“{pick(story.quoteTh, story.quoteEn)}”</blockquote>
                <footer>
                  <span>{pick(story.nameTh, story.nameEn).replace("คุณ", "")}</span>
                  <div>
                    <strong>{pick(story.nameTh, story.nameEn)}</strong>
                    <small>{pick(story.planTh, story.planEn)}</small>
                  </div>
                </footer>
              </motion.article>
            ))}
          </div>
        </section>
      </section>

      {signupOpen && (
        <div className="gn-signup-overlay" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setSignupOpen(false)}>
          <motion.section
            className="gn-signup-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="signup-title"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            <button type="button" className="gn-signup-close" aria-label={pick("ปิด", "Close")} onClick={() => setSignupOpen(false)}>×</button>
            <p className="gn-signup-kicker">{pick("สร้างบัญชี", "Create account")}</p>
            <h2 id="signup-title">{pick("มาเริ่มดูแลต้นไม้กัน", "Let’s grow together")}</h2>
            <p className="gn-signup-plan">
              {pick("แพ็กเกจที่เลือก", "Selected plan")}:
              <strong>{pick(PLANS.find((item) => item.id === selected)?.nameTh, PLANS.find((item) => item.id === selected)?.nameEn)}</strong>
            </p>
            <form onSubmit={submit}>
              <label htmlFor={nameId}>{pick("ชื่อ", "Name")}</label>
              <div className="gn-signup-field">
                <UserRound aria-hidden="true" />
                <input id={nameId} autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} placeholder={pick("ชื่อของคุณ", "Your name")} disabled={busy} required />
              </div>
              <label htmlFor={emailId}>{pick("อีเมล", "Email")}</label>
              <div className="gn-signup-field">
                <Mail aria-hidden="true" />
                <input id={emailId} type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" disabled={busy} required />
              </div>
              {error && <p className="gn-signup-error" role="alert">{error}</p>}
              <button type="submit" className="gn-signup-submit" disabled={busy}>
                {busy ? pick("กำลังสร้างสมาชิก…", "Creating membership…") : pick("สร้างบัญชีและเริ่มต้น", "Create account & continue")}
                <ArrowRight aria-hidden="true" />
              </button>
            </form>
            <p className="gn-signup-note">{pick("โปรไฟล์จะถูกเก็บในเบราว์เซอร์เครื่องนี้สำหรับการแสดงผลตัวอย่าง", "This preview stores your profile locally in this browser.")}</p>
          </motion.section>
        </div>
      )}
    </main>
  );
}
