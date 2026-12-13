import { createFileRoute } from "@tanstack/react-router";
import OrderTrackingPage from "@/components/account/OrderTrackingPage";

export const Route = createFileRoute("/_authed/order/$orderId")({
  head: () => ({
    meta: [{ title: "ติดตามคำสั่งซื้อ — Green Nook" }],
  }),
  component: OrderRoutePage,
});

function OrderRoutePage() {
  const { orderId } = Route.useParams();
  return <OrderTrackingPage orderId={orderId} />;
}
