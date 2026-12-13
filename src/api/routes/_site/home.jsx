import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/home/Hero";
import ValueBar from "@/components/home/ValueBar";
import BestSellers from "@/components/home/BestSellers";
import LightPicker from "@/components/home/LightPicker";
import PlantKitBand from "@/components/home/PlantKitBand";
import Reviews from "@/components/home/Reviews";
import QuizCta from "@/components/home/QuizCta";

export const Route = createFileRoute("/_site/home")({
  head: () => ({
    meta: [
      { title: "Green Nook — มุมสีเขียวเล็ก ๆ ที่เลี้ยงรอดจริง" },
      {
        name: "description",
        content:
          "ร้านต้นไม้ฟอกอากาศและชุดจัดสวนมินิสำหรับคอนโด เลือกต้นไม้ตามแสงในห้อง รับประกัน 14 วัน ส่งฟรีครบ 700 บาท",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Hero />
      <ValueBar />
      <BestSellers />
      <LightPicker />
      <PlantKitBand />
      <Reviews />
      <QuizCta />
    </>
  );
}