import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import ProductCard from "@/components/site/ProductCard";
import Reveal from "@/components/site/Reveal";
import { bestsellers } from "@/data/products";
import { useLang } from "@/lib/i18n";

export default function BestSellers() {
  const { pick } = useLang();
  const items = bestsellers();

  return (
    <section className="section-pad">
      <div className="container-page">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="eyebrow">{pick("สินค้าขายดี", "Bestsellers")}</p>
            <h2 className="mt-3 font-heading text-2xl font-semibold sm:text-3xl">
              {pick("ต้นไม้ที่ลูกค้าเลือกมากที่สุด", "The plants customers pick most")}
            </h2>
            <p className="mt-2 max-w-lg text-[15px] text-muted-foreground">
              {pick(
                "สี่ต้นนี้อยู่รอดในห้องแอร์ ไม่มีระเบียง และมีหน้าต่างบานเดียว",
                "These four survive an air-conditioned room with no balcony and a single window."
              )}
            </p>
          </div>
          <Link
            to="/shop"
            className="hidden items-center gap-1.5 text-sm font-medium text-primary hover:underline sm:flex"
          >
            {pick("ดูทั้งหมด", "See all")}
            <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-9 lg:grid-cols-4">
          {items.map((product, index) => (
            <Reveal key={product.id} delay={index * 70}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>

        <Link
          to="/shop"
          className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline sm:hidden"
        >
          {pick("ดูสินค้าทั้งหมด", "See all products")}
          <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
        </Link>
      </div>
    </section>
  );
}