import { createFileRoute } from "@tanstack/react-router";
import { GreenNookMembership } from "@/components/auth/GreenNookMembership";

export const Route = createFileRoute("/_authed/membership")({
  head: () => ({
    meta: [{ title: "แพ็กเกจสมาชิก — Green Nook" }],
  }),
  component: GreenNookMembership,
});
