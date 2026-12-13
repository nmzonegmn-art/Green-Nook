import { Link } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import { STUDIO_IMAGE } from "@/data/products";
import { useLang } from "@/lib/i18n";

export default function PlantKitBand() {
  const { pick } = useLang();

  const lines = [
    { th: "มุมทำงาน — พลูด่าง + กระถางเซรามิก + ดิน 2 ลิตร", en: "Desk corner — Pothos + ceramic pot + 2L soil" },
    { th: "หัวเตียง — ลิ้นมังกร + กระถางเซรามิก + ดิน 2 ลิตร", en: "Bedside — Snake Plant + ceramic pot + 2L soil" },
    { th: "ห้องไม่มีแสง — ซีซีแซท + กระถางเซรามิก + ดิน 2 ลิตร", en: "No-light room — ZZ Plant + ceramic pot + 2L soil" },
  ];

  return (
    <section className="section-pad">
      <div className="container-page">
        <div className="grid overflow-hidden rounded-[2rem] bg-card lg:grid-cols-2">
          <div className="order-2 p-8 sm:p-12 lg:order-1 lg:p-14">
            <p className="eyebrow">Plant Kit</p>
            <h2 className="mt-3 font-heading text-2xl font-semibold leading-snug sm:text-3xl">
              {pick("ได้ครบทั้งต้น กระถาง และดิน ในกล่องเดียว", "Plant, pot and soil in a single box")}
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted-foreground">
              {pick(
                "ไม่ต้องไล่ซื้อกระถางกับดินแยก เผื่อคุณอยู่ห้องแค่ 25 ตร.ม. เลือกชุดตามมุมที่อยากได้ แล้วแกะกล่องจัดวางได้เลย พร้อมการ์ดดูแลภาษาไทยในทุกกล่อง",
                "No hunting for a pot and soil separately when your room is 25 sqm. Choose the corner you want to fill, unbox and arrange, with a care card in every box."
              )}
            </p>
            <ul className="mt-6 space-y-2 text-[14px] text-foreground/80">
              {lines.map((line) => (
                <li key={line.en}>· {pick(line.th, line.en)}</li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/shop"
                search={{ category: "kit" }}
                className="inline-flex h-11 items-center justify-center rounded-xl bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                {pick("ดูชุดทั้งหมด", "See all kits")}
              </Link>
              <p className="rounded-full bg-accent/15 px-3.5 py-1.5 text-[13px] font-medium text-accent">
                {pick("ลด 10% ด้วยโค้ด NOOK10", "10% off with code NOOK10")}
              </p>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <Image
              src={STUDIO_IMAGE}
              alt={pick(
                "สตูดิโอแพ็กต้นไม้พร้อมกล่องกระดาษและการ์ดดูแล",
                "Packing studio with cardboard boxes and care cards"
              )}
              className="h-64 w-full lg:h-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}