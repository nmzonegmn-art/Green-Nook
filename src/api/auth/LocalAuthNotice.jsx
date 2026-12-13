import { Link } from "@tanstack/react-router";
import { useLang } from "@/lib/i18n";

export function LocalAuthNotice() {
  const { pick } = useLang();
  return (
    <div className="container-page max-w-xl py-16 text-center sm:py-24">
      <p className="eyebrow">{pick("โหมดตัวอย่างในเครื่อง", "Local preview mode")}</p>
      <h1 className="mt-3 font-heading text-2xl font-semibold">
        {pick("ฟีเจอร์นี้ต้องใช้ระบบบัญชีออนไลน์", "This feature needs an online account service")}
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        {pick(
          "โปรเจกต์นี้ไม่เชื่อมต่อ Base44 จึงไม่มีการรีเซ็ตรหัสผ่านหรือยืนยันตัวตนทางอีเมล",
          "This project is not connected to Base44, so password resets and email verification are unavailable."
        )}
      </p>
      <Link to="/login" className="mt-6 inline-flex h-11 items-center rounded-xl bg-primary px-5 text-sm font-medium text-primary-foreground">
        {pick("กลับไปหน้าโปรไฟล์ในเครื่อง", "Go to local profile")}
      </Link>
    </div>
  );
}
