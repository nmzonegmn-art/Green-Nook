import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { SlidersHorizontal, X } from "lucide-react";
import ProductCard from "@/components/site/ProductCard";
import Reveal from "@/components/site/Reveal";
import { CATEGORIES, DIFFICULTY_OPTIONS, LIGHT_OPTIONS, products } from "@/data/products";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_site/shop")({
  validateSearch: (search) => ({
    light: typeof search.light === "string" ? search.light : undefined,
    category: typeof search.category === "string" ? search.category : undefined,
  }),
  head: () => ({
    meta: [
      { title: "สินค้าทั้งหมด — Green Nook" },
      {
        name: "description",
        content: "ต้นไม้ กระถาง อุปกรณ์ และชุด Plant Kit สำหรับห้องขนาดเล็ก พร้อมตัวกรองตามแสงและระดับความง่าย",
      },
    ],
  }),
  component: ShopPage,
});

const PRICE_RANGES = [
  { id: "low", th: "ไม่เกิน 250 บาท", en: "Under ฿250", test: (p) => p.price <= 250 },
  { id: "mid", th: "251–450 บาท", en: "฿251–450", test: (p) => p.price > 250 && p.price <= 450 },
  { id: "high", th: "มากกว่า 450 บาท", en: "Over ฿450", test: (p) => p.price > 450 },
];

const SORTS = [
  { id: "bestseller", th: "ขายดี", en: "Bestsellers" },
  { id: "price-asc", th: "ราคาต่ำไปสูง", en: "Price: low to high" },
  { id: "price-desc", th: "ราคาสูงไปต่ำ", en: "Price: high to low" },
];

function ShopPage() {
  const search = Route.useSearch();
  const { pick } = useLang();
  const [category, setCategory] = useState(search.category || "all");
  const [lights, setLights] = useState(search.light ? [search.light] : []);
  const [levels, setLevels] = useState([]);
  const [petSafe, setPetSafe] = useState(false);
  const [ranges, setRanges] = useState([]);
  const [sort, setSort] = useState("bestseller");
  const [panelOpen, setPanelOpen] = useState(false);

  const toggle = (list, setList, value) =>
    setList(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);

  const reset = () => {
    setCategory("all");
    setLights([]);
    setLevels([]);
    setPetSafe(false);
    setRanges([]);
  };

  const filtered = useMemo(() => {
    const result = products.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (lights.length && !p.light.some((l) => lights.includes(l))) return false;
      if (levels.length && !levels.includes(p.difficulty)) return false;
      if (petSafe && p.petSafe !== true) return false;
      if (ranges.length && !ranges.some((id) => PRICE_RANGES.find((r) => r.id === id).test(p))) return false;
      return true;
    });

    if (sort === "price-asc") return [...result].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") return [...result].sort((a, b) => b.price - a.price);
    return [...result].sort((a, b) => Number(b.bestseller) - Number(a.bestseller));
  }, [category, lights, levels, petSafe, ranges, sort]);

  const activeCount =
    (category !== "all" ? 1 : 0) + lights.length + levels.length + (petSafe ? 1 : 0) + ranges.length;

  const filters = (
    <div className="space-y-7">
      <FilterGroup title={pick("หมวด", "Category")}>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((item) => (
            <Chip key={item.id} active={category === item.id} onClick={() => setCategory(item.id)}>
              {pick(item.label, item.labelEn)}
            </Chip>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title={pick("แสงที่ต้องการ", "Light needs")}>
        <div className="flex flex-wrap gap-2">
          {LIGHT_OPTIONS.map((item) => (
            <Chip key={item.id} active={lights.includes(item.id)} onClick={() => toggle(lights, setLights, item.id)}>
              {pick(item.label, item.labelEn)}
            </Chip>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title={pick("ความง่าย", "Difficulty")}>
        <div className="flex flex-wrap gap-2">
          {DIFFICULTY_OPTIONS.map((item) => (
            <Chip key={item.id} active={levels.includes(item.id)} onClick={() => toggle(levels, setLevels, item.id)}>
              {pick(item.label, item.labelEn)}
            </Chip>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title={pick("สัตว์เลี้ยง", "Pets")}>
        <Chip active={petSafe} onClick={() => setPetSafe((v) => !v)}>
          {pick("ปลอดภัยกับสัตว์เลี้ยง", "Pet-safe")}
        </Chip>
      </FilterGroup>

      <FilterGroup title={pick("ราคา", "Price")}>
        <div className="flex flex-wrap gap-2">
          {PRICE_RANGES.map((item) => (
            <Chip key={item.id} active={ranges.includes(item.id)} onClick={() => toggle(ranges, setRanges, item.id)}>
              {pick(item.th, item.en)}
            </Chip>
          ))}
        </div>
      </FilterGroup>

      <button type="button" onClick={reset} className="text-[13px] font-medium text-primary hover:underline">
        {pick("ล้างตัวกรอง", "Clear filters")}
      </button>
    </div>
  );

  return (
    <div className="container-page py-10 sm:py-14">
      <header className="max-w-xl">
        <p className="eyebrow">{pick("สินค้าทั้งหมด", "All products")}</p>
        <h1 className="mt-3 font-heading text-[1.75rem] font-semibold sm:text-4xl">
          {pick("ต้นไม้และของใช้ในห้องเล็ก", "Plants and essentials for small rooms")}
        </h1>
        <p className="mt-2 text-[15px] text-muted-foreground">
          {pick(
            `แสดง ${filtered.length} จาก ${products.length} รายการ`,
            `Showing ${filtered.length} of ${products.length} items`
          )}
        </p>
      </header>

      <div className="mt-8 flex items-center justify-between gap-3 lg:hidden">
        <button
          type="button"
          onClick={() => setPanelOpen((v) => !v)}
          className="inline-flex h-10 items-center gap-2 rounded-xl border border-border bg-card px-4 text-sm font-medium"
        >
          <SlidersHorizontal className="h-4 w-4" strokeWidth={1.7} />
          {pick("ตัวกรอง", "Filters")}
          {activeCount ? ` (${activeCount})` : ""}
        </button>
        <SortSelect value={sort} onChange={setSort} />
      </div>

      {panelOpen && (
        <div className="mt-4 rounded-2xl border border-border/70 bg-card p-5 lg:hidden">
          <div className="mb-4 flex items-center justify-between">
            <p className="font-heading text-sm font-medium">{pick("ตัวกรองสินค้า", "Product filters")}</p>
            <button type="button" onClick={() => setPanelOpen(false)} aria-label={pick("ปิดตัวกรอง", "Close filters")}>
              <X className="h-4 w-4" strokeWidth={1.8} />
            </button>
          </div>
          {filters}
        </div>
      )}

      <div className="mt-8 grid gap-10 lg:grid-cols-[220px_1fr] lg:gap-12">
        <aside className="hidden lg:block">
          <div className="sticky top-28">{filters}</div>
        </aside>

        <div>
          <div className="mb-6 hidden items-center justify-between lg:flex">
            <p className="text-sm text-muted-foreground">
              {pick(`${filtered.length} รายการ`, `${filtered.length} items`)}
            </p>
            <SortSelect value={sort} onChange={setSort} />
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border py-16 text-center">
              <p className="font-heading text-base font-medium">
                {pick("ไม่พบสินค้าที่ตรงกับตัวกรอง", "No products match those filters")}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                {pick("ลองลดตัวกรองลง หรือเริ่มใหม่ทั้งหมด", "Try removing a filter, or start again.")}
              </p>
              <button
                type="button"
                onClick={reset}
                className="mt-5 inline-flex h-10 items-center rounded-xl bg-primary px-4 text-sm font-medium text-primary-foreground"
              >
                {pick("ล้างตัวกรอง", "Clear filters")}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-x-5 gap-y-9 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((product, index) => (
                <Reveal key={product.id} delay={Math.min(index, 6) * 50}>
                  <ProductCard product={product} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function FilterGroup({ title, children }) {
  return (
    <div>
      <p className="mb-2.5 font-heading text-[13px] font-medium">{title}</p>
      {children}
    </div>
  );
}

function Chip({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full border px-3.5 py-1.5 text-[13px] transition-colors",
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-card text-foreground/75 hover:border-primary/40"
      )}
    >
      {children}
    </button>
  );
}

function SortSelect({ value, onChange }) {
  const { pick } = useLang();
  return (
    <label className="flex items-center gap-2 text-[13px] text-muted-foreground">
      {pick("เรียงตาม", "Sort by")}
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-10 rounded-xl border border-border bg-card px-3 text-[13px] text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
      >
        {SORTS.map((item) => (
          <option key={item.id} value={item.id}>
            {pick(item.th, item.en)}
          </option>
        ))}
      </select>
    </label>
  );
}