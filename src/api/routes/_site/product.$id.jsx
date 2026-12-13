import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ChevronRight, Minus, Plus, MessageCircle, ShieldCheck, Truck } from "lucide-react";
import { Image } from "@/components/ui/image";
import ProductCard from "@/components/site/ProductCard";
import ProductReviews from "@/components/site/ProductReviews";
import { useCart } from "@/components/site/CartContext";
import {
  DIFFICULTY_LABEL,
  DIFFICULTY_LABEL_EN,
  LIGHT_LABEL,
  LIGHT_LABEL_EN,
  formatPrice,
  getProduct,
  relatedProducts,
  STUDIO_IMAGE,
} from "@/data/products";
import { useLang } from "@/lib/i18n";
import { toast } from "sonner";

export const Route = createFileRoute("/_site/product/$id")({
  loader: ({ params }) => {
    const product = getProduct(params.id);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.product?.nameTh || "สินค้า"} — Green Nook` },
      {
        name: "description",
        content: loaderData?.product?.description?.slice(0, 150) || "รายละเอียดสินค้า Green Nook",
      },
    ],
  }),
  component: ProductPage,
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const { addItem } = useCart();
  const { lang, pick } = useLang();
  const [qty, setQty] = useState(1);
  const related = relatedProducts(product);

  const name = pick(product.nameTh, product.nameEn);
  const kitItems = product.kitItems ? pick(product.kitItems, product.kitItemsEn) : null;
  const lightLabels = product.light.length
    ? product.light.map((l) => (lang === "en" ? LIGHT_LABEL_EN[l] : LIGHT_LABEL[l])).join(" · ")
    : pick("ไม่เกี่ยวข้อง", "Not applicable");

  return (
    <div className="container-page py-8 sm:py-12">
      <nav className="flex flex-wrap items-center gap-1.5 text-[13px] text-muted-foreground">
        <Link to="/home" className="hover:text-foreground">
          {pick("หน้าแรก", "Home")}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link to="/shop" className="hover:text-foreground">
          {pick("สินค้า", "Shop")}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-foreground">{name}</span>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        <div>
          <div className="overflow-hidden rounded-[1.75rem] bg-secondary/50">
            <Image src={product.images[0]} alt={name} className="aspect-square w-full" />
          </div>
          <div className="mt-4 flex items-center gap-4 rounded-2xl border border-border/70 bg-card p-4">
            <Image
              src={STUDIO_IMAGE}
              alt={pick("การแพ็กต้นไม้ในสตูดิโอ", "Plants being packed in the studio")}
              className="h-16 w-16 rounded-xl"
            />
            <p className="text-[13px] leading-relaxed text-muted-foreground">
              {pick(
                "ทุกต้นแพ็กด้วยมือในสตูดิโอ ใส่การ์ดดูแลภาษาไทย และรับประกัน 14 วันหากเสียหายจากการขนส่ง",
                "Every plant is packed by hand in our studio with a care card, and covered by a 14-day transit guarantee."
              )}
            </p>
          </div>
        </div>

        <div>
          {product.difficulty && (
            <span className="inline-flex rounded-full bg-secondary px-3 py-1 text-[12px] font-medium text-primary">
              {lang === "en" ? DIFFICULTY_LABEL_EN[product.difficulty] : DIFFICULTY_LABEL[product.difficulty]}
            </span>
          )}
          <h1 className="mt-3 font-heading text-[1.75rem] font-semibold leading-snug sm:text-4xl">{name}</h1>
          <p className="mt-1 text-[13px] uppercase tracking-[0.14em] text-muted-foreground">
            {pick(product.nameEn, product.nameTh)}
          </p>
          <p className="mt-4 font-heading text-2xl font-semibold text-foreground">{formatPrice(product.price, lang)}</p>
          <p className="mt-4 text-[15px] leading-relaxed text-foreground/80">
            {pick(product.description, product.descriptionEn)}
          </p>

          {kitItems && (
            <div className="mt-5 rounded-2xl bg-secondary/50 p-4">
              <p className="text-[13px] font-medium">{pick("ในชุดประกอบด้วย", "In the box")}</p>
              <ul className="mt-2 space-y-1 text-[13px] text-foreground/75">
                {kitItems.map((item) => (
                  <li key={item}>· {item}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <div className="flex h-12 items-center rounded-xl border border-border bg-card">
              <button
                type="button"
                onClick={() => setQty((v) => Math.max(1, v - 1))}
                className="flex h-12 w-11 items-center justify-center text-foreground/70 hover:text-foreground"
                aria-label={pick("ลดจำนวน", "Decrease quantity")}
              >
                <Minus className="h-4 w-4" strokeWidth={1.8} />
              </button>
              <span className="w-8 text-center text-sm font-medium">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((v) => Math.min(10, v + 1))}
                className="flex h-12 w-11 items-center justify-center text-foreground/70 hover:text-foreground"
                aria-label={pick("เพิ่มจำนวน", "Increase quantity")}
              >
                <Plus className="h-4 w-4" strokeWidth={1.8} />
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                addItem(product.id, qty);
                toast.success(pick("เพิ่มลงตะกร้าแล้ว", "Added to your cart"));
              }}
              className="inline-flex h-12 flex-1 items-center justify-center rounded-xl bg-primary px-6 text-[15px] font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              {pick("ใส่ตะกร้า", "Add to cart")}
            </button>
          </div>

          <a
            href="https://line.me/R/ti/p/@greennook"
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-border bg-card text-sm font-medium text-foreground transition-colors hover:bg-secondary/60"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={1.7} /> {pick("ถามเราทาง LINE", "Ask us on LINE")}
          </a>

          <dl className="mt-7 divide-y divide-border/70 rounded-2xl border border-border/70 bg-card">
            <CareRow
              label={pick("การรดน้ำ", "Watering")}
              value={product.water ? pick(product.water, product.waterEn) : pick("ไม่ต้องรดน้ำ (อุปกรณ์)", "No watering (supplies)")}
            />
            <CareRow label={pick("ปริมาณแสง", "Light")} value={lightLabels} />
            <CareRow
              label={pick("ปลอดภัยกับสัตว์เลี้ยง", "Pet-safe")}
              value={
                product.petSafe === null
                  ? pick("ไม่เกี่ยวข้อง", "Not applicable")
                  : product.petSafe
                    ? pick("ปลอดภัย", "Safe")
                    : pick("ไม่ปลอดภัย", "Not safe")
              }
            />
            <CareRow label={pick("ขนาด", "Size")} value={pick(product.height, product.heightEn)} />
            <CareRow
              label={pick("กระถาง / บรรจุภัณฑ์", "Pot / packaging")}
              value={pick(product.potSize, product.potSizeEn)}
            />
          </dl>

          <div className="mt-5 flex flex-wrap gap-4 text-[12px] text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Truck className="h-3.5 w-3.5" strokeWidth={1.7} /> {pick("ส่งภายใน 1–3 วันทำการ", "Ships in 1–3 working days")}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.7} /> {pick("รับประกัน 14 วัน", "14-day guarantee")}
            </span>
          </div>
        </div>
      </div>

      <ProductReviews />

      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="font-heading text-xl font-semibold">{pick("สินค้าที่เกี่ยวข้อง", "You may also like")}</h2>
          <div className="mt-5 grid grid-cols-2 gap-x-5 gap-y-8 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function CareRow({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-6 px-5 py-3.5">
      <dt className="text-[13px] text-muted-foreground">{label}</dt>
      <dd className="max-w-[60%] text-right text-[13px] font-medium text-foreground">{value}</dd>
    </div>
  );
}