"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { getProductBySlug, PRODUCTS } from "@/data/products";
import { MEGA_MENU_COLUMNS } from "@/data/site";
import { ProductCard } from "./ProductCard";
import { ThemeToggle } from "./ThemeToggle";
import {
  BagIcon,
  CloseIcon,
  MenuIcon,
  ReturnArrow,
  SearchIcon,
  UserIcon,
} from "./Icons";
import styles from "./Header.module.css";

const FEATURED_SLUGS = ["whey-isolate", "training-tee", "cast-kettlebell"];

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop", hasMega: true },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { totalItems, openDrawer } = useCart();

  const [megaOpenPath, setMegaOpenPath] = useState<string | null>(null);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [searchOpenPath, setSearchOpenPath] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);

  const closeTimerRef = useRef<number | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const megaOpen = megaOpenPath === pathname;
  const mobileOpen = mobileOpenPath === pathname;
  const searchOpen = searchOpenPath === pathname;

  const isOverlay = isHome && !scrolled && !megaOpen && !searchOpen;

  const setMegaOpen = (open: boolean) => setMegaOpenPath(open ? pathname : null);
  const setMobileOpen = (open: boolean) =>
    setMobileOpenPath(open ? pathname : null);
  const setSearchOpen = (open: boolean) => {
    setSearchOpenPath(open ? pathname : null);
    if (!open) setSearchQuery("");
  };

  const featuredProducts = FEATURED_SLUGS.map((s) => getProductBySlug(s)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p)
  );

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const searchResults = trimmedQuery
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmedQuery) ||
          p.categoryLabel.toLowerCase().includes(trimmedQuery) ||
          p.subcategory.toLowerCase().includes(trimmedQuery) ||
          p.description.toLowerCase().includes(trimmedQuery)
      ).slice(0, 6)
    : PRODUCTS.slice(0, 4);

  // Track scroll position to switch overlaid homepage header to solid surface
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Focus search input when search panel opens
  useEffect(() => {
    if (searchOpen) {
      window.setTimeout(() => searchInputRef.current?.focus(), 60);
    }
  }, [searchOpen]);

  // Close menus on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpenPath(null);
        setMobileOpenPath(null);
        setSearchOpenPath(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const openMega = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    setSearchOpenPath(null);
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
                setSearchOpen(!searchOpen);
              }}
              aria-label="Search products"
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

        {/* Desktop Shop Mega Menu */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              className={styles.megaPanel}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={openMega}
              onMouseLeave={scheduleCloseMega}
            >
              <div className={styles.megaInner}>
                <div className={styles.megaCols}>
                  {MEGA_MENU_COLUMNS.map((col) => (
                    <div key={col.title}>
                      <Link href={col.href} className={styles.megaColTitle}>
                        {col.title}
                      </Link>
                      <ul className={styles.megaLinkList}>
                        {col.links.map((link) => (
                          <li key={link.label}>
                            <Link href={link.href} className={styles.megaLink}>
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className={styles.megaFeatured}>
                  {featuredProducts.map((product) => (
                    <ProductCard
                      key={product.slug}
                      product={product}
                      variant="grid"
                      showBadge
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Quick Search Dropdown */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              className={styles.searchPanel}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className={styles.searchInner}>
                <div className={styles.searchBarRow}>
                  <SearchIcon size={18} />
                  <input
                    ref={searchInputRef}
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search whey, hoodies, kettlebells..."
                    className={styles.searchInput}
                    aria-label="Search CHALK catalog"
                  />
                  <button
                    type="button"
                    className={styles.searchCloseBtn}
                    onClick={() => setSearchOpen(false)}
                    aria-label="Close search"
                  >
                    <CloseIcon size={16} />
                  </button>
                </div>

                <div className={styles.searchResultsGrid}>
                  {searchResults.length > 0 ? (
                    searchResults.map((product) => (
                      <Link
                        key={product.slug}
                        href={`/products/${product.slug}`}
                        className={styles.searchResultItem}
                        onClick={() => setSearchOpen(false)}
                      >
                        <span className={styles.searchThumbWrap}>
                          <Image
                            src={product.images[0].src}
                            alt={product.name}
                            width={120}
                            height={120}
                            className={styles.searchThumbImg}
                          />
                        </span>
                        <span className={styles.searchMeta}>
                          <span className={styles.searchName}>
                            {product.name}
                          </span>
                          <span className={styles.searchSub}>
                            {product.subcategory} · ${product.price}
                          </span>
                        </span>
                      </Link>
                    ))
                  ) : (
                    <p className={styles.searchEmpty}>
                      No products match &ldquo;{searchQuery}&rdquo;.
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {(megaOpen || searchOpen) && (
          <motion.div
            className={styles.megaBackdrop}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => {
              setMegaOpen(false);
              setSearchOpen(false);
            }}
          />
        )}
      </AnimatePresence>

      {/* Mobile & Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className={styles.mobileOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              className={styles.mobileDrawer}
              data-lenis-prevent
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className={styles.mobileHeader}>
                <Link href="/" className={styles.mobileLogo}>
                  chalk<span className={styles.mobileLogoDot}>.</span>
                </Link>
                <button
                  type="button"
                  className={styles.mobileClose}
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                >
                  <CloseIcon />
                </button>
              </div>

              <div className={styles.mobileNavList}>
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={styles.mobileNavLink}
                  >
                    {item.label}
                  </Link>
                ))}
                <Link href="/journal" className={styles.mobileNavLink}>
                  Journal
                </Link>
                <Link href="/faq" className={styles.mobileNavLink}>
                  FAQ
                </Link>
              </div>

              <div className={styles.mobileCatSection}>
                <Link href="/shop/fuel" className={styles.mobileCatChip}>
                  <span>Fuel</span>
                  <ReturnArrow size={13} />
                </Link>
                <Link href="/shop/train" className={styles.mobileCatChip}>
                  <span>Train</span>
                  <ReturnArrow size={13} />
                </Link>
                <Link href="/shop/lift" className={styles.mobileCatChip}>
                  <span>Lift</span>
                  <ReturnArrow size={13} />
                </Link>
                <Link href="/shop/new-arrivals" className={styles.mobileCatChip}>
                  <span>New</span>
                  <ReturnArrow size={13} />
                </Link>
              </div>

              <div className={styles.mobileFooterLinks}>
                <Link href="/cart">View cart ({totalItems})</Link>
                <Link href="/legal#shipping">Shipping</Link>
                <Link href="/legal#privacy">Privacy</Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
