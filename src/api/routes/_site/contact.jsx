import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Check, Clock, Instagram, Mail, MessageCircle, Package, ShoppingBag, Truck } from "lucide-react";
import { contactChannels } from "@/data/content";
import { submitContact } from "@/lib/server-fns";
import { useLang } from "@/lib/i18n";
import ContactCinematicHero from "@/components/site/ContactCinematicHero";

export const Route = createFileRoute("/_site/contact")({
  head: () => ({
    meta: [
      { title: "ติดต่อเรา — Green Nook" },
      { name: "description", content: "สอบถามเรื่องสินค้า ติดตามพัสดุ หรือเคลมต้นไม้ ทักไลน์ @greennook ตอบทุกวัน 09:00–18:00" },
    ],
  }),
  component: ContactPage,
});

const SUBJECTS = [
  { value: "ถามเรื่องสินค้า", th: "ถามเรื่องสินค้า", en: "Product question" },
  { value: "ติดตามพัสดุ", th: "ติดตามพัสดุ", en: "Track my parcel" },
  { value: "เคลมต้นไม้", th: "เคลมต้นไม้", en: "Plant claim" },
  { value: "อื่น ๆ", th: "อื่น ๆ", en: "Something else" },
];

const STEPS = [
  {
    icon: ShoppingBag,
    th: "1. เลือกใส่ตะกร้า",
    en: "1. Add to cart",
    textTh: "เลือกต้นไม้หรือชุดที่ใช่ แล้วกดใส่ตะกร้า",
    textEn: "Pick the plant or kit you like and add it to your cart.",
  },
  {
    icon: Package,
    th: "2. กรอกที่อยู่",
    en: "2. Enter your address",
    textTh: "กรอกชื่อ เบอร์โทร และที่อยู่จัดส่งให้ครบ",
    textEn: "Fill in your name, phone and delivery address.",
  },
  {
    icon: Truck,
    th: "3. ยืนยันคำสั่งซื้อ",
    en: "3. Confirm the order",
    textTh: "รับเลขที่คำสั่งซื้อ แล้วรอทีมแพ็กติดต่อกลับ",
    textEn: "Get your order number and wait for our team to confirm.",
  },
];

function ContactPage() {
  const { pick } = useLang();
  const [form, setForm] = useState({ name: "", phone: "", email: "", subject: SUBJECTS[0].value, message: "" });
  const [errors, setErrors] = useState({});
  const [state, setState] = useState("idle");

  const update = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = pick("กรุณากรอกชื่อ", "Please enter your name");
    if (!/^0\d{9}$/.test(form.phone))
      next.phone = pick("เบอร์โทร 10 หลัก เริ่มต้นด้วย 0", "A 10-digit phone number starting with 0");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = pick("อีเมลยังไม่ถูกต้อง", "That email looks wrong");
    if (form.message.trim().length < 10)
      next.message = pick("ข้อความอย่างน้อย 10 ตัวอักษร", "Please write at least 10 characters");
    return next;
  };

  const submit = async (event) => {
    event.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    setState("sending");
    try {
      await submitContact({ data: form });
      setState("done");
    } catch {
      setState("idle");
      setErrors({
        message: pick("ส่งไม่สำเร็จ ลองอีกครั้งหรือทักไลน์เราได้เลย", "Sending failed. Try again or message us on LINE."),
      });
    }
  };

  return (
    <>
      <ContactCinematicHero />
      <div className="container-page py-12 sm:py-16">

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <div>
          {state === "done" ? (
            <div className="rounded-2xl border border-border/70 bg-card p-8 text-center">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-primary">
                <Check className="h-5 w-5" strokeWidth={2} />
              </span>
              <h2 className="mt-4 font-heading text-lg font-medium">
                {pick("บันทึกข้อความไว้ในเบราว์เซอร์นี้แล้ว", "Your message is saved in this browser")}
              </h2>
              <p className="mt-2 text-[14px] text-muted-foreground">
                {pick(
                  "โหมดตัวอย่างไม่ได้ส่งข้อความถึงร้าน หากต้องการคำตอบ กรุณาติดต่อทาง LINE @greennook",
                  "Preview mode does not deliver messages to the shop. For a reply, contact @greennook on LINE."
                )}
              </p>
              <button
                type="button"
                onClick={() => {
                  setForm({ name: "", phone: "", email: "", subject: SUBJECTS[0].value, message: "" });
                  setState("idle");
                }}
                className="mt-5 text-[13px] font-medium text-primary hover:underline"
              >
                {pick("ส่งข้อความอีกครั้ง", "Send another message")}
              </button>
            </div>
          ) : (
            <form id="contact-form" onSubmit={submit} className="scroll-mt-28 rounded-2xl border border-border/70 bg-card p-6 sm:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label={pick("ชื่อ", "Name")} error={errors.name}>
                  <input
                    value={form.name}
                    onChange={(event) => update("name", event.target.value)}
                    className="h-11 w-full rounded-xl border border-input bg-background px-3.5 text-[14px] focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder={pick("ชื่อของคุณ", "Your name")}
                  />
                </Field>
                <Field label={pick("เบอร์โทร", "Phone")} error={errors.phone}>
                  <input
                    value={form.phone}
                    onChange={(event) => update("phone", event.target.value)}
                    inputMode="numeric"
                    className="h-11 w-full rounded-xl border border-input bg-background px-3.5 text-[14px] focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="08xxxxxxxx"
                  />
                </Field>
                <Field label={pick("อีเมล", "Email")} error={errors.email}>
                  <input
                    value={form.email}
                    onChange={(event) => update("email", event.target.value)}
                    className="h-11 w-full rounded-xl border border-input bg-background px-3.5 text-[14px] focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="you@email.com"
                  />
                </Field>
                <Field label={pick("หัวข้อ", "Subject")}>
                  <select
                    value={form.subject}
                    onChange={(event) => update("subject", event.target.value)}
                    className="h-11 w-full rounded-xl border border-input bg-background px-3 text-[14px] focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    {SUBJECTS.map((subject) => (
                      <option key={subject.value} value={subject.value}>
                        {pick(subject.th, subject.en)}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>

              <div className="mt-4">
                <Field label={pick("ข้อความ", "Message")} error={errors.message}>
                  <textarea
                    value={form.message}
                    onChange={(event) => update("message", event.target.value)}
                    rows={5}
                    className="w-full rounded-xl border border-input bg-background p-3.5 text-[14px] focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder={pick(
                      "เล่าให้ฟังหน่อยว่าห้องคุณเป็นแบบไหน หรือมีอะไรให้ช่วย",
                      "Tell us about your room, or what you need help with"
                    )}
                  />
                </Field>
              </div>

              <button
                type="submit"
                disabled={state === "sending"}
                className="mt-5 inline-flex h-12 w-full items-center justify-center rounded-xl bg-primary px-6 text-[15px] font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60 sm:w-auto"
              >
                {state === "sending" ? pick("กำลังส่ง...", "Sending...") : pick("ส่งข้อความ", "Send message")}
              </button>
              <p className="mt-3 text-[12px] text-muted-foreground">
                {pick(
                  "โหมดตัวอย่างจะบันทึกข้อความในเบราว์เซอร์นี้เท่านั้น ไม่ได้ส่งถึงทีมร้าน",
                  "Preview mode saves this message in this browser only. It is not delivered to the shop."
                )}
              </p>
            </form>
          )}

          <div className="mt-8">
            <h2 className="font-heading text-base font-medium">{pick("ขั้นตอนการสั่งซื้อ 3 ขั้น", "Ordering in three steps")}</h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {STEPS.map((step) => (
                <div key={step.en} className="rounded-2xl bg-secondary/50 p-4">
                  <step.icon className="h-4.5 w-4.5 text-primary" strokeWidth={1.7} />
                  <p className="mt-2 font-heading text-[13px] font-medium">{pick(step.th, step.en)}</p>
                  <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">{pick(step.textTh, step.textEn)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside className="space-y-4">
          <div className="rounded-2xl border border-border/70 bg-card p-6">
            <h2 className="font-heading text-base font-medium">{pick("ช่องทางอื่น", "Other channels")}</h2>
            <ul className="mt-4 space-y-3 text-[14px]">
              <li>
                <a href={contactChannels[0].href} className="flex items-center gap-3 hover:text-primary">
                  <MessageCircle className="h-4 w-4 text-primary" strokeWidth={1.7} />
                  LINE {contactChannels[0].value}
                </a>
              </li>
              <li>
                <a href={contactChannels[1].href} className="flex items-center gap-3 hover:text-primary">
                  <Instagram className="h-4 w-4 text-primary" strokeWidth={1.7} />
                  Instagram {contactChannels[1].value}
                </a>
              </li>
              <li>
                <a href={contactChannels[2].href} className="flex items-center gap-3 hover:text-primary">
                  <Mail className="h-4 w-4 text-primary" strokeWidth={1.7} />
                  {contactChannels[2].value}
                </a>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Clock className="h-4 w-4" strokeWidth={1.7} />
                {pick("ตอบทุกวัน 09:00–18:00", "Replies daily, 09:00–18:00")}
              </li>
            </ul>
          </div>

          <div id="contact-map" className="scroll-mt-28 overflow-hidden rounded-2xl border border-border/70">
            <iframe
              title={pick("แผนที่สตูดิโอ Green Nook", "Green Nook studio map")}
              src="https://www.google.com/maps?q=Chatuchak,Bangkok&output=embed"
              className="h-56 w-full border-0"
              loading="lazy"
            />
            <div className="bg-card p-5">
              <p className="font-heading text-[14px] font-medium">
                {pick("สตูดิโอจำลอง เขตจตุจักร กรุงเทพฯ", "Demo studio, Chatuchak, Bangkok")}
              </p>
              <p className="mt-1 text-[13px] text-muted-foreground">
                {pick("ส่งสินค้าทั่วประเทศผ่านขนส่ง", "We ship nationwide by courier")}
              </p>
            </div>
          </div>
        </aside>
      </div>
      </div>
    </>
  );
}

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[13px] font-medium text-foreground/80">{label}</span>
      {children}
      {error && <span className="mt-1 block text-[12px] text-accent">{error}</span>}
    </label>
  );
}