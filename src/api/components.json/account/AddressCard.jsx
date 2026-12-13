import { MapPin, Pencil, Star, Trash2 } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export default function AddressCard({ address, onEdit, onDelete, onMakeDefault, busy }) {
  const { pick } = useLang();

  return (
    <div
      className={cn(
        "rounded-2xl border bg-card p-5",
        address.is_default ? "border-primary/50" : "border-border/70"
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
            <MapPin className="h-4 w-4" strokeWidth={1.7} />
          </span>
          <div>
            <p className="flex flex-wrap items-center gap-2 font-heading text-[15px] font-medium">
              {address.label || address.recipient_name}
              {address.is_default && (
                <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary">
                  {pick("ค่าเริ่มต้น", "Default")}
                </span>
              )}
            </p>
            <p className="mt-0.5 text-[13px] text-muted-foreground">
              {address.recipient_name} · {address.phone}
            </p>
            <p className="mt-1 text-[13px] leading-relaxed text-foreground/75">
              {address.address} {address.province} {address.postal_code}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2 text-[12px]">
        {!address.is_default && (
          <button
            type="button"
            onClick={() => onMakeDefault(address)}
            disabled={busy}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border px-3 font-medium text-foreground/80 transition-colors hover:border-primary/40 disabled:opacity-50"
          >
            <Star className="h-3.5 w-3.5" strokeWidth={1.8} /> {pick("ตั้งเป็นค่าเริ่มต้น", "Make default")}
          </button>
        )}
        <button
          type="button"
          onClick={() => onEdit(address)}
          disabled={busy}
          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border px-3 font-medium text-foreground/80 transition-colors hover:border-primary/40 disabled:opacity-50"
        >
          <Pencil className="h-3.5 w-3.5" strokeWidth={1.8} /> {pick("แก้ไข", "Edit")}
        </button>
        <button
          type="button"
          onClick={() => onDelete(address)}
          disabled={busy}
          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border px-3 font-medium text-muted-foreground transition-colors hover:border-accent/50 hover:text-accent disabled:opacity-50"
        >
          <Trash2 className="h-3.5 w-3.5" strokeWidth={1.8} /> {pick("ลบ", "Delete")}
        </button>
      </div>
    </div>
  );
}