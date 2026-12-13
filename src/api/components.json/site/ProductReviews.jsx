import ScrollingTestimonials from "@/components/ui/scrolling-testimonials";
import { reviews } from "@/data/content";
import { useLang } from "@/lib/i18n";

export default function ProductReviews() {
  const { pick } = useLang();
  const testimonials = reviews.map((review, index) => ({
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
      badge={pick("เรื่องเล่าจากคนรักต้นไม้", "GROWN WITH GREEN NOOK")}
      title={pick("มุมสีเขียวเล็ก ๆ เรื่องราวดี ๆ", "Small green corners, lovely stories")}
      subtitle={pick(
        "ฟังจากลูกค้าที่เลือกต้นไม้ให้เข้ากับพื้นที่และชีวิตประจำวัน",
        "Notes from customers finding plants that fit their spaces and everyday lives.",
      )}
      backgroundColor="hsl(var(--secondary) / 0.25)"
      speed={32000}
      className="mt-16 sm:mt-20"
    />
  );
}
