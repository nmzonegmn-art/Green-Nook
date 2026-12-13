import { useState } from "react";
import { useLang } from "@/lib/i18n";

const EMPTY = { label: "", recipient_name: "", phone: "", address: "", province: "", postal_code: "" };

export default function AddressForm({ initial, onSubmit, onCancel, submitting }) {
  const { pick } = useLang();
  const [form, setForm] = useState({ ...EMPTY, ...initial });
  const [errors, setErrors] = useState({});

  const set = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  const submit = (event) => {
    event.preventDefault();
    const next = {};
    if (!form.recipient_name.trim()) next.recipient_name = pick("กรุณากรอกชื่อผู้รับ", "Please enter the recipient name");
    if (!/^0\d{9}$/.test(form.phone))
      next.phone = pick("เบอร์โทร 10 หลัก เริ่มต้นด้วย 0", "A 10-digit phone number starting with 0");
    if (!form.address.trim()) next.address = pick("กรุณากรอกที่อยู่", "Please enter the address");
    if (!form.province.trim()) next.province = pick("กรุณากรอกจังหวัด", "Please enter the province");
    if (!/^\d{5}$/.test(form.postal_code)) next.postal_code = pick("รหัสไปรษณีย์ 5 หลัก", "A 5-digit postal code");
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    onSubmit({
      label: form.label.trim(),
      recipient_name: form.recipient_name.trim(),
      phone: form.phone.trim(),
      address: form.address.trim(),
      province: form.province.trim(),
      postal_code: form.postal_code.trim(),
    });
  };

  return (
    <form onSubmit={submit} className="rounded-2xl border border-border/70 bg-background p-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={pick("ชื่อเรียกที่อยู่", "Address label")}>
          <input
            value={form.label}
            onChange={(event) => set("label", event.target.value)}
            placeholder={pick("บ้าน, ที่ทำงาน", "Home, Office")}
            className="h-11 w-full rounded-xl border border-input bg-card px-3.5 text-[14px] focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </Field>
        <Field label={pick("ชื่อผู้รับ", "Recipient")} error={errors.recipient_name}>
          <input
            value={form.recipient_name}
            onChange={(event) => set("recipient_name", event.target.value)}
            className="h-11 w-full rounded-xl border border-input bg-card px-3.5 text-[14px] focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </Field>
        <Field label={pick("เบอร์โทร", "Phone")} error={errors.phone}>
          <input
            value={form.phone}
            onChange={(event) => set("phone", event.target.value)}
            inputMode="numeric"
            placeholder="08xxxxxxxx"
            className="h-11 w-full rounded-xl border border-input bg-card px-3.5 text-[14px] focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </Field>
        <Field label={pick("จังหวัด", "Province")} error={errors.province}>
          <input
            value={form.province}
            onChange={(event) => set("province", event.target.value)}
            className="h-11 w-full rounded-xl border border-input bg-card px-3.5 text-[14px] focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </Field>
        <div className="sm:col-span-2">
          <Field label={pick("ที่อยู่", "Address")} error={errors.address}>
            <textarea
              value={form.address}
              onChange={(event) => set("address", event.target.value)}
              rows={3}
              placeholder={pick(
                "บ้านเลขที่ / คอนโด / ห้อง / ถนน / เขต",
                "House number / condo / unit / street / district"
              )}
              className="w-full rounded-xl border border-input bg-card p-3.5 text-[14px] focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </Field>
        </div>
        <Field label={pick("รหัสไปรษณีย์", "Postal code")} error={errors.postal_code}>
          <input
            value={form.postal_code}
            onChange={(event) => set("postal_code", event.target.value)}
            inputMode="numeric"
            placeholder="10110"
            className="h-11 w-full rounded-xl border border-input bg-card px-3.5 text-[14px] focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </Field>
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex h-11 items-center rounded-xl bg-primary px-5 text-sm font-medium text-primary-foreground disabled:opacity-60"
        >
          {submitting ? pick("กำลังบันทึก...", "Saving...") : pick("บันทึกที่อยู่", "Save address")}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="inline-flex h-11 items-center rounded-xl border border-border bg-card px-5 text-sm font-medium"
        >
          {pick("ยกเลิก", "Cancel")}
        </button>
      </div>
    </form>
  );
}

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[13px] font-medium text-foreground/80">{label}</span>
      {children}
      {error && <span className="mt-1 block text-[12px] text-accent">{error}</span>}
    </label>
  );
}