import { createFileRoute } from "@tanstack/react-router";
import WalletPage from "@/components/account/WalletPage";

export const Route = createFileRoute("/_authed/wallet")({
  head: () => ({
    meta: [{ title: "บัญชีเงินฝากและโปรโมชัน — Green Nook" }],
  }),
  component: WalletPage,
});
