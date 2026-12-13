import ScrollingTestimonials from "@/components/ui/scrolling-testimonials";
import { reviews } from "@/data/content";
import { useLang } from "@/lib/i18n";

export default function Reviews({ count = 9, title }) {
  const { pick } = useLang();
  const testimonials = reviews.slice(0, count).map((review, index) => ({
    id: `${review.nameEn}-${index}`,
    quote: pick(review.text, review.textEn),
    name: pick(review.name, review.nameEn),
    role: pick("ลูกค้า Green Nook", "Green Nook customer"),
    company: pick(review.context, review.contextEn),
    rating: review.rating,
  }));

  return (
    <ScrollingTestimonials
      testimonials={testimonials}
      badge={pick("รีวิวลูกค้า", "Customer reviews")}
      title={title || pick("เสียงจากลูกค้า", "What customers say")}
      subtitle={pick(
        "ประสบการณ์จริงจากลูกค้าที่เลือกต้นไม้ให้เข้ากับพื้นที่ของตัวเอง",
        "Stories from customers who found plants that fit their spaces.",
      )}
      backgroundColor="hsl(var(--secondary) / 0.25)"
      className="py-16 sm:py-20 lg:py-24"
      height={540}
    />
  );
}