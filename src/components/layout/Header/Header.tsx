"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { selectCartTotalItems, useCartStore } from "@/store/useCartStore";
import { PRODUCTS, type Product } from "@/data/products";
import { FAQ_ITEMS, type FaqItem } from "@/data/faq";
import { NAV_LINKS } from "@/data/navigation";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { BagIcon, MenuIcon, SearchIcon, UserIcon } from "@/components/ui/Icons";

const SearchDrawer = dynamic(
  () => import("@/features/search/SearchDrawer").then((m) => m.SearchDrawer),
  { ssr: false }
);

const MegaMenu = dynamic(
  () => import("./MegaMenu").then((m) => m.MegaMenu),
  { ssr: false }
);

const MobileNavDrawer = dynamic(
  () => import("./MobileNavDrawer").then((m) => m.MobileNavDrawer),
  { ssr: false }
);

const FEATURED_SLUGS = [
  "jet-black-hooded-tracksuit",
  "air-max-plus-3-crimson",
  "al-ahly-home-jersey",
];

const NAV_KEY_BY_HREF: Record<string, "home" | "shop" | "about" | "contact"> = {
  "/": "home",
  "/shop": "shop",
  "/about": "about",
  "/contact": "contact",
};

const ICON_BTN_CLASS =
  "relative inline-flex items-center justify-center p-1 border-0 outline-none bg-transparent shadow-none text-current cursor-pointer transition-[opacity,transform] duration-200 ease-[var(--ease-expo)] hover:opacity-72 focus:outline-none focus-visible:outline-none focus-visible:opacity-65";

interface HeaderProps {
  products?: Product[];
  faqs?: FaqItem[];
}

export function Header({
  products = PRODUCTS,
  faqs = FAQ_ITEMS,
}: HeaderProps) {
  const pathname = usePathname();
  const tNav = useTranslations("Nav");
  const isHome = pathname === "/";
  const totalItems = useCartStore(selectCartTotalItems);
  const openDrawer = useCartStore((s) => s.openDrawer);

  const [megaOpenPath, setMegaOpenPath] = useState<string | null>(null);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [searchOpenPath, setSearchOpenPath] = useState<string | null>(null);
  const [hasMountedMega, setHasMountedMega] = useState(false);
  const [hasMountedMobile, setHasMountedMobile] = useState(false);
  const [hasMountedSearch, setHasMountedSearch] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const closeTimerRef = useRef<number | null>(null);

  const megaOpen = megaOpenPath === pathname;
  const mobileOpen = mobileOpenPath === pathname;
  const searchOpen = searchOpenPath === pathname;

  const isOverlay = isHome && !scrolled && !megaOpen;

  const setMegaOpen = (open: boolean) => {
    if (open) setHasMountedMega(true);
    setMegaOpenPath(open ? pathname : null);
  };
  const setMobileOpen = (open: boolean) => {
    if (open) setHasMountedMobile(true);
    setMobileOpenPath(open ? pathname : null);
  };
  const setSearchOpen = (open: boolean) => {
    if (open) setHasMountedSearch(true);
    setSearchOpenPath(open ? pathname : null);
  };

  const featuredProducts = FEATURED_SLUGS.map((slug) =>
    products.find((p) => p.slug === slug)
  ).filter((p): p is Product => Boolean(p));

  // Track scroll position to switch overlaid homepage header to solid surface
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpenPath(null);
        setMobileOpenPath(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const openMega = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    setHasMountedMega(true);
    setMegaOpenPath(pathname);
  };

  const scheduleCloseMega = () => {
    closeTimerRef.current = window.setTimeout(() => {
      setMegaOpenPath(null);
    }, 160);
  };

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/shop") {
      return pathname.startsWith("/shop") || pathname.startsWith("/products");
    }
    return pathname.startsWith(href);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-[60] w-full h-[76px] max-[639px]:h-[68px] transition-[background-color,color,border-color] duration-280 ${
          isHome ? "-mb-[76px] max-[639px]:-mb-[68px]" : ""
        } ${
          isOverlay
            ? "chalk-header-overlay bg-transparent text-white border-b border-transparent"
            : "bg-[var(--color-header-solid-bg)] backdrop-blur-[12px] text-fg border-b border-line"
        }`}
        onMouseLeave={scheduleCloseMega}
      >
        <div className="w-full h-full ps-10 pe-20 grid grid-cols-[1fr_auto_1fr] items-center gap-5 max-[1023px]:ps-5 max-[1023px]:pe-[72px] max-[1023px]:grid-cols-[1fr_auto] max-[809px]:px-4">
          <div className="flex items-center justify-self-start">
            <Link
              href="/"
              dir="ltr"
              data-header-logo
              className={`inline-flex items-center leading-none transition-[opacity,color] duration-200 hover:opacity-78 ${
                isOverlay
                  ? "text-white"
                  : "text-[#171B40] dark:text-[#C0F20A]"
              }`}
              aria-label="Athletic Home"
            >
              <BrandLogo
                variant="wordmark"
                className="h-[26px] max-[639px]:h-[22px]"
              />
            </Link>
          </div>

          <nav
            className="inline-flex items-center justify-self-center gap-8 max-[1023px]:hidden"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              const navKey = NAV_KEY_BY_HREF[item.href];
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`chalk-nav-link ${
                    active ? "chalk-nav-link-active" : ""
                  }`}
                  onMouseEnter={() => {
                    if (item.hasMega) openMega();
                    else setMegaOpen(false);
                  }}
                  onFocus={() => {
                    if (item.hasMega) openMega();
                  }}
                >
                  {navKey ? tNav(navKey) : item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center justify-self-end gap-[26px] max-[1023px]:gap-[18px] max-[639px]:gap-4">
            <button
              type="button"
              className={ICON_BTN_CLASS}
              onClick={() => {
                setMegaOpen(false);
                setSearchOpen(true);
              }}
              aria-label={tNav("searchAria")}
              aria-expanded={searchOpen}
            >
              <SearchIcon size={24} />
            </button>

            <button
              type="button"
              className={ICON_BTN_CLASS}
              onClick={openDrawer}
              aria-label={tNav("cartAria", { count: totalItems })}
            >
              <BagIcon size={24} />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-1.5 min-w-4 h-4 px-1 rounded-full bg-brand text-brand-fg text-[10px] font-bold leading-none inline-flex items-center justify-center tabular-nums">
                  {totalItems}
                </span>
              )}
            </button>

            <ThemeToggle className={`${ICON_BTN_CLASS} text-[24px] leading-none`} />

            <Link
              href="/login"
              className={ICON_BTN_CLASS}
              aria-label={tNav("accountAria")}
            >
              <UserIcon size={24} />
            </Link>

            <button
              type="button"
              className="hidden max-[1023px]:inline-flex relative items-center justify-center p-1 border-0 outline-none bg-transparent shadow-none text-current cursor-pointer transition-[opacity,transform] duration-200 ease-[var(--ease-expo)] hover:opacity-72 focus:outline-none focus-visible:outline-none focus-visible:opacity-65"
              onClick={() => setMobileOpen(true)}
              aria-label={tNav("menuAria")}
            >
              <MenuIcon size={24} />
            </button>
          </div>
        </div>

        {hasMountedMega && (
          <MegaMenu
            isOpen={megaOpen}
            featuredProducts={featuredProducts}
            onMouseEnter={openMega}
            onMouseLeave={scheduleCloseMega}
          />
        )}
      </header>

      {megaOpen && (
        <div
          className="fixed inset-0 bg-overlay z-[54]"
          onClick={() => setMegaOpen(false)}
        />
      )}

      {hasMountedSearch && (
        <SearchDrawer
          isOpen={searchOpen}
          onClose={() => setSearchOpen(false)}
          products={products}
          faqs={faqs}
        />
      )}

      {hasMountedMobile && (
        <MobileNavDrawer
          isOpen={mobileOpen}
          totalItems={totalItems}
          onClose={() => setMobileOpen(false)}
        />
      )}
    </>
  );
}
