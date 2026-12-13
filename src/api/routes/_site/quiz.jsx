import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, RotateCcw, Plus } from "lucide-react";
import { Image } from "@/components/ui/image";
import { useCart } from "@/components/site/CartContext";
import { PLANT_PRODUCTS, formatPrice } from "@/data/products";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export const Route = createFileRoute("/_site/quiz")({
  head: () => ({
    meta: [
      { title: "หาต้นไม้ที่ใช่ — Green Nook" },
      { name: "description", content: "ตอบ 3 ข้อเรื่องแสงในห้อง เวลาดูแล และสัตว์เลี้ยง แล้วรับต้นไม้ที่เหมาะกับห้องคุณ" },
    ],
  }),
  component: QuizPage,
});

const QUESTIONS = [
  {
    id: "light",
    titleTh: "ห้องของคุณได้รับแสงแค่ไหน?",
    titleEn: "How much light does your room get?",
    options: [
      { value: "low", labelTh: "แสงน้อยมาก", labelEn: "Very low light", detailTh: "ไม่มีหน้าต่างหรือมีแสงเข้าเพียงเล็กน้อย", detailEn: "No window or very little natural light" },
      { value: "mid", labelTh: "แสงปานกลาง", labelEn: "Medium light", detailTh: "มีหน้าต่างแต่ไม่โดนแดดตรง", detailEn: "A window, but no direct sun" },
      { value: "high", labelTh: "แสงสว่าง", labelEn: "Bright indirect light", detailTh: "ห้องสว่าง แต่แสงไม่ส่องโดนใบโดยตรง", detailEn: "A bright room without direct sun on the leaves" },
      { value: "direct", labelTh: "มีแดดส่องตรง", labelEn: "Some direct sun", detailTh: "ริมหน้าต่างหรือระเบียงที่มีแดดส่องถึง", detailEn: "A sunny windowsill or balcony" },
    ],
  },
  {
    id: "care",
    titleTh: "คุณมีเวลาดูแลต้นไม้แค่ไหน?",
    titleEn: "How much time do you have for care?",
    options: [
      { value: "rare", labelTh: "แทบไม่มีเวลา", labelEn: "Hardly any", detailTh: "ขอแค่รดน้ำนาน ๆ ครั้ง", detailEn: "Water only every few weeks" },
      { value: "weekly", labelTh: "สัปดาห์ละครั้ง", labelEn: "Once a week", detailTh: "มีเวลาว่างช่วงสุดสัปดาห์", detailEn: "Some time at the weekend" },
      { value: "often", labelTh: "ทุกสองสามวัน", labelEn: "Every few days", detailTh: "แวะเช็กดินและใบได้บ่อย", detailEn: "I can check the soil and leaves often" },
      { value: "daily", labelTh: "ทุกวัน", labelEn: "Every day", detailTh: "ชอบดูแลต้นไม้เป็นกิจวัตร", detailEn: "I enjoy daily plant care" },
    ],
  },
  {
    id: "pets",
    titleTh: "มีสัตว์เลี้ยงชนิดไหนอยู่ที่บ้าน?",
    titleEn: "Which pets share your home?",
    options: [
      { value: "cat", labelTh: "แมว", labelEn: "Cats", detailTh: "ขอเลือกต้นที่ปลอดภัยกับแมว", detailEn: "Show plants safe around cats" },
      { value: "dog", labelTh: "สุนัข", labelEn: "Dogs", detailTh: "ขอเลือกต้นที่ปลอดภัยกับสุนัข", detailEn: "Show plants safe around dogs" },
      { value: "both", labelTh: "ทั้งแมวและสุนัข", labelEn: "Both", detailTh: "ต้องปลอดภัยกับสัตว์เลี้ยงทั้งคู่", detailEn: "Safe around both kinds of pets" },
      { value: "none", labelTh: "ไม่มีสัตว์เลี้ยง", labelEn: "No pets", detailTh: "เลือกดูต้นไม้ได้ทุกชนิด", detailEn: "Any plant is fine" },
    ],
  },
];

function recommend(answers) {
  let pool = PLANT_PRODUCTS.filter((p) => p.light.includes(answers.light));
  if (answers.care === "rare") pool = pool.filter((p) => p.difficulty === "easy-plus");
  if (answers.pets !== "none") pool = pool.filter((p) => p.petSafe === true);
  const order = { "easy-plus": 0, easy: 1, medium: 2 };
  const preferredDifficulty = { rare: "easy-plus", weekly: "easy", often: "medium", daily: "medium" }[answers.care];
  pool = [...pool].sort(
    (a, b) =>
      Math.abs(order[a.difficulty] - order[preferredDifficulty]) -
      Math.abs(order[b.difficulty] - order[preferredDifficulty])
  );
  if (pool.length === 0) return { results: [PLANT_PRODUCTS.find((p) => p.id === "p04")], fallback: true };
  return { results: pool.slice(0, 3), fallback: false };
}

function QuizPage() {
  const { addItem } = useCart();
  const { lang, pick } = useLang();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [done, setDone] = useState(false);

  const current = QUESTIONS[step];

  const choose = (value) => {
    const next = { ...answers, [current.id]: value };
    setAnswers(next);
    if (step < QUESTIONS.length - 1) {
      setStep(step + 1);
    } else {
      setDone(true);
    }
  };

  const restart = () => {
    setAnswers({});
    setStep(0);
    setDone(false);
  };

  const labelOf = (questionId, value) => {
    const question = QUESTIONS.find((q) => q.id === questionId);
    const option = question.options.find((o) => o.value === value);
    return option ? pick(option.labelTh, option.labelEn) : "-";
  };

  const result = done ? recommend(answers) : null;

  return (
    <div className="container-page max-w-3xl py-12 sm:py-16">
      {!done ? (
        <>
          <p className="eyebrow">{pick("หาต้นไม้ที่ใช่", "Find your plant")}</p>
          <h1 className="mt-3 font-heading text-[1.75rem] font-semibold sm:text-4xl">
            {pick("ตอบ 3 ข้อ แล้วเจอต้นที่เหมาะกับห้องคุณ", "Three questions to your perfect plant")}
          </h1>

          <div className="mt-8">
            <div className="flex items-center justify-between text-[13px] text-muted-foreground">
              <span>
                {pick(`ข้อ ${step + 1} จาก ${QUESTIONS.length}`, `Question ${step + 1} of ${QUESTIONS.length}`)}
              </span>
              <span>{Math.round(((step + 1) / QUESTIONS.length) * 100)}%</span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
              <div
                className="h-full rounded-full bg-primary transition-all duration-500"
                style={{ width: `${((step + 1) / QUESTIONS.length) * 100}%` }}
              />
            </div>
          </div>

          <h2 className="mt-10 font-heading text-xl font-medium sm:text-2xl">{pick(current.titleTh, current.titleEn)}</h2>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {current.options.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => choose(option.value)}
                className={cn(
                  "rounded-2xl border p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:shadow-sm",
                  answers[current.id] === option.value ? "border-primary bg-secondary/60" : "border-border bg-card"
                )}
              >
                <p className="font-heading text-[15px] font-medium">{pick(option.labelTh, option.labelEn)}</p>
                <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
                  {pick(option.detailTh, option.detailEn)}
                </p>
              </button>
            ))}
          </div>

          {step > 0 && (
            <button
              type="button"
              onClick={() => setStep(step - 1)}
              className="mt-8 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.7} /> {pick("ย้อนกลับ", "Back")}
            </button>
          )}
        </>
      ) : (
        <>
          <p className="eyebrow">{pick("ผลลัพธ์ของคุณ", "Your result")}</p>
          <h1 className="mt-3 font-heading text-[1.75rem] font-semibold sm:text-4xl">
            {pick("ต้นไม้ที่เหมาะกับห้องคุณ", "Plants that suit your room")}
          </h1>
          <div className="mt-4 flex flex-wrap gap-2 text-[13px]">
            <SummaryChip label={`${pick("แสง", "Light")}: ${labelOf("light", answers.light)}`} />
            <SummaryChip label={`${pick("เวลา", "Time")}: ${labelOf("care", answers.care)}`} />
            <SummaryChip label={`${pick("สัตว์เลี้ยง", "Pets")}: ${labelOf("pets", answers.pets)}`} />
          </div>

          {result.fallback && (
            <p className="mt-6 rounded-2xl bg-accent/12 p-4 text-[13px] leading-relaxed text-foreground/80">
              {pick(
                "ห้องแบบนี้เลือกต้นที่ปลอดภัยกับสัตว์เลี้ยงได้ยาก ทักไลน์ให้เราช่วยเลือกนะ",
                "Pet-safe plants for this kind of room are rare. Message us on LINE and we will help you choose."
              )}
            </p>
          )}

          <div className="mt-8 space-y-4">
            {result.results.map((product) => (
              <div key={product.id} className="flex gap-4 rounded-2xl border border-border/70 bg-card p-4">
                <Link to="/product/$id" params={{ id: product.id }} className="shrink-0">
                  <Image
                    src={product.images[0]}
                    alt={pick(product.nameTh, product.nameEn)}
                    className="h-24 w-24 rounded-xl"
                  />
                </Link>
                <div className="min-w-0 flex-1">
                  <Link to="/product/$id" params={{ id: product.id }}>
                    <h2 className="font-heading text-[15px] font-medium">{pick(product.nameTh, product.nameEn)}</h2>
                  </Link>
                  <p className="mt-0.5 text-[13px] text-muted-foreground">{formatPrice(product.price, lang)}</p>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-foreground/75">
                    {pick(product.reason, product.reasonEn)}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      addItem(product.id, 1);
                      toast.success(pick("เพิ่มลงตะกร้าแล้ว", "Added to your cart"));
                    }}
                    className="mt-2.5 inline-flex items-center gap-1.5 text-[13px] font-medium text-primary hover:underline"
                  >
                    <Plus className="h-3.5 w-3.5" strokeWidth={2} /> {pick("ใส่ตะกร้า", "Add to cart")}
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={restart}
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-border bg-card px-5 text-sm font-medium"
            >
              <RotateCcw className="h-4 w-4" strokeWidth={1.7} /> {pick("ทำแบบทดสอบอีกครั้ง", "Take the quiz again")}
            </button>
            <Link
              to="/shop"
              className="inline-flex h-11 items-center rounded-xl bg-primary px-5 text-sm font-medium text-primary-foreground"
            >
              {pick("ดูสินค้าทั้งหมด", "See all products")}
            </Link>
          </div>
        </>
      )}
    </div>
  );
}

function SummaryChip({ label }) {
  return <span className="rounded-full bg-secondary px-3 py-1 text-foreground/80">{label}</span>;
}