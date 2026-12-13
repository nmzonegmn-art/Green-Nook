import { HeadContent, Outlet, Scripts, createRootRoute } from "@tanstack/react-router";
import { DefaultCatchBoundary } from "@/components/DefaultCatchBoundary";
import { NotFound } from "@/components/NotFound";
import { PageTransition } from "@/components/ui/PageTransition";
import { GlowPointer } from "@/components/ui/spotlight-card";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider } from "@/lib/AuthContext";
import { LanguageProvider } from "@/lib/i18n";
import { GlobalMusicToggle, SiteMusicProvider } from "@/components/site/SiteMusic";
import appCss from "@/index.css?url";

export const Route = createRootRoute({
  // Per-page <title>/meta come from each route's head(); this is the shared base.
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Green Nook — มุมสีเขียวเล็ก ๆ ที่เลี้ยงรอดจริง" },
      { name: "description", content: "ร้านต้นไม้ฟอกอากาศและชุดจัดสวนมินิสำหรับคอนโด รับประกัน 14 วัน ส่งฟรีครบ 700 บาท" },
    ],
    // No icon link: the platform adds the app's logo when serving.
    links: [
      { rel: "stylesheet", href: appCss },
    ],
  }),
  errorComponent: DefaultCatchBoundary,
  notFoundComponent: () => <NotFound />,
  shellComponent: RootDocument,
  component: RootComponent,
});

function RootComponent() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <SiteMusicProvider>
          <GlowPointer />
          <GlobalMusicToggle />
          <Outlet />
          <PageTransition />
          <Toaster />
        </SiteMusicProvider>
      </AuthProvider>
    </LanguageProvider>
  );
}

// The document. There is no index.html: the server renders <html> from here.
function RootDocument({ children }) {
  return (
    <html lang="th">
      <head>
        <HeadContent />
      </head>
      {/* data-react-root: the builder's preview bridge looks for #root and falls back to this. */}
      <body data-react-root="true">
        {children}
        <Scripts />
      </body>
    </html>
  );
}