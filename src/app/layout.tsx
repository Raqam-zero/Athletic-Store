import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { StoreHydration } from "@/components/layout/StoreHydration";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header/Header";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { CartDrawer } from "@/features/cart/CartDrawer";
import { getProducts } from "@/lib/supabase/queries/products";
import { getFaqItems } from "@/lib/supabase/queries/faq";
import "lenis/dist/lenis.css";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("chalk-theme");if(t!=="dark"&&t!=="light"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}document.documentElement.setAttribute("data-theme",t);document.documentElement.classList.toggle("dark",t==="dark");document.documentElement.style.colorScheme=t;}catch(e){}})();`;

export const metadata: Metadata = {
  title: {
    default: "CHALK: Fuel, train and lift gear",
    template: "%s | CHALK",
  },
  description:
    "One store for the whole session: protein and hydration, training apparel and home-gym iron. Plain labels, tested batches.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [products, faqs] = await Promise.all([getProducts(), getFaqItems()]);

  return (
    <html
      lang="en"
      className={geistSans.variable}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body>
        <StoreHydration />
        <SmoothScroll />
        <AnnouncementBar />
        <Header products={products} faqs={faqs} />
        <CartDrawer />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
