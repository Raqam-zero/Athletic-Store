import type { Metadata } from "next";
import { Cairo, Plus_Jakarta_Sans } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";
import { getLocaleDir } from "@/i18n/config";
import { StoreHydration } from "@/components/layout/StoreHydration";
import { Header } from "@/components/layout/Header/Header";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { CustomScrollbar } from "@/components/layout/CustomScrollbar";
import { StorefrontChrome } from "@/components/layout/StorefrontChrome";
import { PageTransitionProvider } from "@/components/motion/PageTransitionProvider";
import { BrandIntroPreloader } from "@/components/motion/BrandIntroPreloader";
import { CartDrawer } from "@/features/cart/CartDrawer";
import { getProducts } from "@/lib/supabase/queries/products";
import { getFaqItems } from "@/lib/supabase/queries/faq";
import "lenis/dist/lenis.css";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-latin",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const cairo = Cairo({
  variable: "--font-arabic",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("chalk-theme");if(t!=="dark"&&t!=="light"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}document.documentElement.setAttribute("data-theme",t);document.documentElement.classList.toggle("dark",t==="dark");document.documentElement.style.colorScheme=t;}catch(e){}})();`;

export const metadata: Metadata = {
  title: {
    default: "ATHLETIC: Fuel, train and lift gear",
    template: "%s | ATHLETIC",
  },
  description:
    "One store for the whole session: protein and hydration, training apparel and home-gym iron. Plain labels, tested batches.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [locale, messages, products, faqs] = await Promise.all([
    getLocale(),
    getMessages(),
    getProducts(),
    getFaqItems(),
  ]);

  return (
    <html
      lang={locale}
      dir={getLocaleDir(locale)}
      className={`${plusJakartaSans.variable} ${cairo.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body id="chalk-page-root">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <PageTransitionProvider>
            <BrandIntroPreloader />
            <StoreHydration />
            <SmoothScroll />
            <CustomScrollbar />
            <StorefrontChrome
              header={
                <>
                  <Header products={products} faqs={faqs} />
                  <CartDrawer />
                </>
              }
              footer={<Footer />}
            >
              {children}
            </StorefrontChrome>
          </PageTransitionProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
