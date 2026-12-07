"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { selectCartTotalItems, useCartStore } from "@/store/useCartStore";
import { getProductBySlug } from "@/data/products";
import { NAV_LINKS } from "@/data/navigation";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { BagIcon, MenuIcon, SearchIcon, UserIcon } from "@/components/ui/Icons";
import { SearchDrawer } from "@/features/search/SearchDrawer";
import { MegaMenu } from "./MegaMenu";
import { MobileNavDrawer } from "./MobileNavDrawer";
import styles from "./Header.module.css";

const FEATURED_SLUGS = ["whey-isolate", "training-tee", "cast-kettlebell"];

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const totalItems = useCartStore(selectCartTotalItems);
  const openDrawer = useCartStore((s) => s.openDrawer);

  const [megaOpenPath, setMegaOpenPath] = useState<string | null>(null);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [searchOpenPath, setSearchOpenPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const closeTimerRef = useRef<number | null>(null);

  const megaOpen = megaOpenPath === pathname;
  const mobileOpen = mobileOpenPath === pathname;
  const searchOpen = searchOpenPath === pathname;

  const isOverlay = isHome && !scrolled && !megaOpen;

  const setMegaOpen = (open: boolean) => setMegaOpenPath(open ? pathname : null);
  const setMobileOpen = (open: boolean) =>
    setMobileOpenPath(open ? pathname : null);
  const setSearchOpen = (open: boolean) =>
    setSearchOpenPath(open ? pathname : null);

  const featuredProducts = FEATURED_SLUGS.map((s) => getProductBySlug(s)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p)
  );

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
        className={`${styles.headerWrap} ${
          isHome ? styles.headerHome : ""
        } ${isOverlay ? styles.headerOverlay : styles.headerSolid}`}
        onMouseLeave={scheduleCloseMega}
      >
        <div className={styles.headerInner}>
          <div className={styles.leftGroup}>
            <Link href="/" className={styles.logo} aria-label="CHALK Home">
              chalk<span className={styles.logoDot}>.</span>
            </Link>
          </div>

          <nav className={styles.centerNav} aria-label="Primary navigation">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`${styles.navLink} ${
                    active ? styles.navLinkActive : ""
                  }`}
                  onMouseEnter={() => {
                    if (item.hasMega) openMega();
                    else setMegaOpen(false);
                  }}
                  onFocus={() => {
                    if (item.hasMega) openMega();
                  }}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className={styles.rightGroup}>
            <button
              type="button"
              className={styles.iconBtn}
              onClick={() => {
                setMegaOpen(false);
                setSearchOpen(true);
              }}
              aria-label="Search products and FAQs"
              aria-expanded={searchOpen}
            >
              <SearchIcon size={24} />
            </button>

            <button
              type="button"
              className={styles.iconBtn}
              onClick={openDrawer}
              aria-label={`Open cart, ${totalItems} items`}
            >
              <BagIcon size={24} />
              {totalItems > 0 && (
                <span className={styles.bagBadge}>{totalItems}</span>
              )}
            </button>

            <ThemeToggle className={styles.themeToggleBtn} />

            <Link
              href="/contact"
              className={styles.iconBtn}
              aria-label="Contact and support"
            >
              <UserIcon size={24} />
            </Link>

            <button
              type="button"
              className={`${styles.iconBtn} ${styles.menuToggle}`}
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
            >
              <MenuIcon size={24} />
            </button>
          </div>
        </div>

        <MegaMenu
          isOpen={megaOpen}
          featuredProducts={featuredProducts}
          onMouseEnter={openMega}
          onMouseLeave={scheduleCloseMega}
        />
      </header>

      <AnimatePresence>
        {megaOpen && (
          <motion.div
            className={styles.megaBackdrop}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMegaOpen(false)}
          />
        )}
      </AnimatePresence>

      <SearchDrawer
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
      />

      <MobileNavDrawer
        isOpen={mobileOpen}
        totalItems={totalItems}
        onClose={() => setMobileOpen(false)}
      />
    </>
  );
}
