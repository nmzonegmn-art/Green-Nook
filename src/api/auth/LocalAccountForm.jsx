import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Leaf, Mail, UserRound } from "lucide-react";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/lib/AuthContext";
import { useLang } from "@/lib/i18n";
import { safeReturnTo } from "@/lib/authReturnTo";

export function LocalAccountForm({ mode }) {
  const { login } = useAuth();
  const { pick } = useLang();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const isRegister = mode === "register";
  const returnTo = safeReturnTo();

  const submit = (event) => {
    event.preventDefault();
    const normalizedEmail = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      setError(pick("กรุณากรอกอีเมลให้ถูกต้อง", "Please enter a valid email address"));
      return;
    }
    if (isRegister && !name.trim()) {
      setError(pick("กรุณากรอกชื่อ", "Please enter your name"));
      return;
    }
    login(normalizedEmail, name.trim() || normalizedEmail.split("@")[0]);
    window.location.assign(returnTo === "/" ? "/home" : returnTo);
  };

  return (
    <AuthLayout
      icon={isRegister ? UserRound : Leaf}
      title={pick(isRegister ? "สร้างโปรไฟล์ในเครื่องนี้" : "เข้าสู่ Green Nook", isRegister ? "Create a local profile" : "Continue to Green Nook")}
      subtitle={pick(
        "ไม่ต้องใช้บัญชี Base44 โปรไฟล์และข้อมูลจะอยู่ในเบราว์เซอร์เครื่องนี้เท่านั้น",
        "No Base44 account is required. Your profile and data stay in this browser."
      )}
    >
      <form onSubmit={submit} className="space-y-4">
        {isRegister && (
          <div className="space-y-2">
            <Label htmlFor="local-name">{pick("ชื่อ", "Name")}</Label>
            <div className="relative">
              <UserRound className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
              <Input id="local-name" autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} className="h-12 pl-10" required />
            </div>
          </div>
        )}
        <div className="space-y-2">
          <Label htmlFor="local-email">{pick("อีเมล", "Email")}</Label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <Input id="local-email" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} className="h-12 pl-10" required />
          </div>
        </div>
        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        <button type="submit" className="inline-flex h-12 w-full items-center justify-center rounded-md bg-primary text-sm font-medium text-primary-foreground hover:bg-primary/90">
          {pick("ดำเนินการต่อ", "Continue")}
        </button>
      </form>
      <p className="mt-5 text-center text-xs leading-relaxed text-muted-foreground">
        {pick(
          "โหมดนี้ไม่มีการยืนยันตัวตนจริง อย่าใช้ข้อมูลส่วนตัวหรือรหัสผ่านที่ใช้กับบริการอื่น",
          "This preview does not verify identity. Do not enter sensitive information or passwords used elsewhere."
        )}
      </p>
      <p className="mt-5 text-center text-sm text-muted-foreground">
        {isRegister ? pick("มีโปรไฟล์ในเครื่องนี้แล้ว?", "Already have a local profile?") : pick("ยังไม่มีโปรไฟล์?", "New to this browser?")}{" "}
        <Link to={isRegister ? "/login" : "/register"} className="font-medium text-primary hover:underline">
          {isRegister ? pick("เข้าสู่ระบบ", "Continue") : pick("สร้างโปรไฟล์", "Create one")}
        </Link>
      </p>
    </AuthLayout>
  );
}
