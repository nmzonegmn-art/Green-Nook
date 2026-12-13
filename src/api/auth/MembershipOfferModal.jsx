import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, Crown, Leaf, X } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useAuth } from "@/lib/AuthContext";
import { useLang } from "@/lib/i18n";
import { getLocalMembership } from "@/lib/localStore";

const OFFER_KEY = "greennook-membership-offer-snooze-v1";

export function MembershipOfferModal() {
  const { isAuthenticated, user } = useAuth();
  const { pick } = useLang();
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!isAuthenticated || !user?.email) return;
    if (getLocalMembership(user.email)) return;
    const until = Number(localStorage.getItem(OFFER_KEY) || 0);
    if (Date.now() < until) return;
    const timer = window.setTimeout(() => setOpen(true), 700);
    return () => window.clearTimeout(timer);
  }, [isAuthenticated, user?.email]);

  function snooze(hours) {
    localStorage.setItem(OFFER_KEY, String(Date.now() + hours * 60 * 60 * 1000));
    setOpen(false);
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80] grid place-items-center bg-[#07100a]/65 p-4 backdrop-blur-md" role="presentation">
      <motion.section
        role="dialog"
        aria-modal="true"
        aria-labelledby="membership-offer-title"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-[620px] overflow-hidden rounded-[28px] border border-white/20 bg-[#111a12]/95 text-white shadow-[0_35px_100px_rgba(0,0,0,.55)]"
      >
        <button
          type="button"
          aria-label={pick("ปิด", "Close")}
          onClick={() => snooze(24)}
          className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/[0.07] text-white/75 transition-colors hover:bg-white/15 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid sm:grid-cols-[0.82fr_1.18fr]">
          <div className="relative hidden min-h-[390px] overflow-hidden sm:block">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=900&q=86')] bg-cover bg-center" />
            <div className="absolute inset-0 bg-[linear-gradient(150deg,rgba(174,197,137,.18),rgba(7,16,10,.72))]" />
            <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/15 bg-black/25 p-4 backdrop-blur-md">
              <Leaf className="h-5 w-5 text-[#d1dda9]" />
              <p className="mt-3 font-heading text-xl leading-tight">
                {pick("ดูแลต้นไม้ให้เปล่งประกาย", "Keep every plant thriving")}
              </p>
            </div>
          </div>

          <div className="p-7 sm:p-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#cddaa6]/20 bg-[#d6e2b2]/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#dce7bd]">
              <Crown className="h-3.5 w-3.5" />
              {pick("สมาชิก Green Nook", "Green Nook membership")}
            </span>
            <h2 id="membership-offer-title" className="mt-5 font-heading text-3xl font-semibold leading-tight">
              {pick("สวนของคุณน่าให้ดูแลมากขึ้น", "Make your garden easier to love")}
            </h2>
            <p className="mt-3 text-[13px] leading-relaxed text-white/65">
              {pick(
                "ได้รับแจ้งเตือนดูแลต้นไม้ โบนัสเงินฝาก 5–12% ส่วนลดพิเศษ ของรางวัลประจำฤดู และสิทธิ์ก่อนใคร",
                "Get care reminders, 5–12% wallet bonuses, member discounts, seasonal gifts and early-access perks."
              )}
            </p>

            <ul className="mt-5 space-y-2.5 text-[12px] text-white/85">
              {[pick("โบนัสเติมเครดิต 5–12%", "5–12% top-up bonuses"),
                pick("แจ้งเตือนดูแลอัตโนมัติ", "Automatic care reminders"),
                pick("ส่วนลดและของรางวัลประจำฤดู", "Seasonal discounts & member gifts")].map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-[#cbd9a0]/15 text-[#dce7bd]">
                    <Check className="h-3 w-3" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <Link
              to="/membership"
              onClick={() => setOpen(false)}
              className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-[#e5eccb]/60 bg-[linear-gradient(160deg,#edf1d7,#bccc97)] text-[13px] font-bold text-[#1b2518] transition-transform hover:-translate-y-0.5"
            >
              {pick("ดูแพ็กเกจและสมัคร", "View plans & join")}
              <ArrowRight className="h-4 w-4" />
            </Link>

            <div className="mt-3 flex items-center justify-center gap-2 text-[10px] text-white/45">
              <button type="button" onClick={() => snooze(24)} className="hover:text-white/80">
                {pick("ซ่อน 24 ชั่วโมง", "Hide for 24 hours")}
              </button>
              <span>•</span>
              <button type="button" onClick={() => snooze(168)} className="hover:text-white/80">
                {pick("ซ่อน 7 วัน", "Hide for 7 days")}
              </button>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
