import { Link } from "@tanstack/react-router";
import { Leaf, Instagram, Mail, MessageCircle } from "lucide-react";
import { useLang } from "@/lib/i18n";

export default function Footer() {
  const { pick } = useLang();

  const menu = [
    { to: "/shop", th: "สินค้าทั้งหมด", en: "All products" },
    { to: "/leaderboard", th: "อันดับสมาชิก", en: "Leaderboard" },
    { to: "/quiz", th: "หาต้นไม้ที่ใช่", en: "Find your plant" },
    { to: "/account", th: "บัญชีของฉัน", en: "My account" },
    { to: "/about", th: "เกี่ยวกับเรา", en: "About us" },
    { to: "/contact", th: "ติดต่อเรา", en: "Contact us" },
  ];

  const policies = [
    { th: "ส่งฟรีเมื่อซื้อครบ 700 บาท", en: "Free shipping over ฿700" },
    { th: "รับประกันต้นไม้ 14 วัน", en: "14-day plant guarantee" },
    { th: "ส่งภายใน 1–3 วันทำการ", en: "Ships in 1–3 working days" },
    { th: "ชำระเงินจำลองสำหรับเว็บตัวอย่าง", en: "Simulated payment for this demo store" },
  ];

  return (
    <footer className="mt-8 bg-[hsl(141_22%_16%)] text-[hsl(54_30%_92%)]">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:py-16">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[hsl(98_29%_87%)]/15">
              <Leaf className="h-4.5 w-4.5" strokeWidth={1.75} />
            </span>
            <span className="font-heading text-lg font-semibold">Green Nook</span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-[hsl(54_20%_85%)]">
            {pick(
              "มุมสีเขียวเล็ก ๆ ที่เลี้ยงรอดจริง ต้นไม้ดูแลง่ายเลือกให้เหมาะกับแสงในห้องคุณ",
              "A small green corner that actually survives. Easy plants chosen for the light in your room."
            )}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold">{pick("เมนู", "Menu")}</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-[hsl(54_20%_85%)]">
            {menu.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="transition-colors hover:text-white">
                  {pick(item.th, item.en)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold">{pick("ช่องทางติดต่อ", "Get in touch")}</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-[hsl(54_20%_85%)]">
            <li>
              <a href="https://line.me/R/ti/p/@greennook" className="flex items-center gap-2 hover:text-white">
                <MessageCircle className="h-4 w-4" strokeWidth={1.6} /> LINE @greennook
              </a>
            </li>
            <li>
              <a href="https://instagram.com/greennook.th" className="flex items-center gap-2 hover:text-white">
                <Instagram className="h-4 w-4" strokeWidth={1.6} /> @greennook.th
              </a>
            </li>
            <li>
              <a href="mailto:hello@greennook.example" className="flex items-center gap-2 hover:text-white">
                <Mail className="h-4 w-4" strokeWidth={1.6} /> hello@greennook.example
              </a>
            </li>
            <li className="pt-1 text-[hsl(54_15%_75%)]">{pick("ตอบทุกวัน 09:00–18:00", "Replies daily, 09:00–18:00")}</li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold">{pick("นโยบายร้าน", "Store policies")}</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-[hsl(54_20%_85%)]">
            {policies.map((item) => (
              <li key={item.en}>{pick(item.th, item.en)}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-[hsl(54_15%_72%)] sm:flex-row sm:items-center sm:justify-between">
          <p>{pick("© 2026 Green Nook เว็บไซต์จำลองเพื่อการเรียน", "© 2026 Green Nook — demo store")}</p>
          <p>{pick("ภาพประกอบสร้างด้วย AI เพื่อใช้ในงานตัวอย่าง", "Illustrations generated with AI for this demo")}</p>
        </div>
      </div>
    </footer>
  );
}