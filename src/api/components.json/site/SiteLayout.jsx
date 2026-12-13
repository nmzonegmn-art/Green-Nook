import { Outlet } from "@tanstack/react-router";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import LineFab from "@/components/site/LineFab";
import { CartProvider } from "@/components/site/CartContext";
import { MembershipOfferModal } from "@/components/auth/MembershipOfferModal";

export default function SiteLayout() {
  return (
    <CartProvider>
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
        <LineFab />
        <MembershipOfferModal />
      </div>
    </CartProvider>
  );
}