import { MessageCircle } from "lucide-react";

export default function LineFab() {
  return (
    <a
      href="https://line.me/R/ti/p/@greennook"
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[hsl(125_15%_45%)] text-white shadow-lg shadow-black/15 transition-transform hover:scale-105"
      aria-label="ทักไลน์ Green Nook"
    >
      <MessageCircle className="h-5 w-5" strokeWidth={1.8} />
    </a>
  );
}