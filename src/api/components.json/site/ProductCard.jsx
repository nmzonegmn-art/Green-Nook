import { Link } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { Image } from "@/components/ui/image";
import { useCart } from "@/components/site/CartContext";
import { DIFFICULTY_LABEL, DIFFICULTY_LABEL_EN, formatPrice } from "@/data/products";
import { useLang } from "@/lib/i18n";
import { toast } from "sonner";

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const { lang, pick } = useLang();
  const name = pick(product.nameTh, product.nameEn);

  return (
    <article className="group">
      <div data-glow-card className="relative overflow-hidden rounded-2xl bg-secondary/50">
        <Link to="/product/$id" params={{ id: product.id }} className="block">
          <Image
            src={product.images[0]}
            alt={name}
            className="aspect-square w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        </Link>
        {product.difficulty && (
          <span className="absolute left-3 top-3 rounded-full bg-card/95 px-2.5 py-1 text-[11px] font-medium text-foreground shadow-sm">
            {lang === "en" ? DIFFICULTY_LABEL_EN[product.difficulty] : DIFFICULTY_LABEL[product.difficulty]}
          </span>
        )}
        {product.bestseller && (
          <span className="absolute right-3 top-3 rounded-full bg-accent px-2.5 py-1 text-[11px] font-medium text-accent-foreground">
            {pick("ขายดี", "Bestseller")}
          </span>
        )}
      </div>

      <div className="mt-3.5 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <Link to="/product/$id" params={{ id: product.id }} className="block">
            <h3 className="truncate font-heading text-[15px] font-medium leading-snug transition-colors group-hover:text-primary">
              {name}
            </h3>
          </Link>
          <p className="mt-0.5 text-sm text-muted-foreground">{formatPrice(product.price, lang)}</p>
        </div>
        <button
          type="button"
          onClick={() => {
            addItem(product.id, 1);
            toast.success(pick("เพิ่มลงตะกร้าแล้ว", "Added to your cart"));
          }}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
          aria-label={pick(`ใส่ตะกร้า ${name}`, `Add ${name} to cart`)}
        >
          <Plus className="h-4 w-4" strokeWidth={1.8} />
        </button>
      </div>
    </article>
  );
}