export interface NavLinkItem {
  label: string;
  href: string;
  hasMega?: boolean;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop", hasMega: true },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const MEGA_MENU_COLUMNS = [
  {
    title: "Fuel",
    href: "/shop/fuel",
    links: [
      { label: "Protein", href: "/shop/fuel" },
      { label: "Hydration", href: "/shop/fuel" },
      { label: "Energy", href: "/shop/fuel" },
      { label: "Snacks", href: "/shop/fuel" },
    ],
  },
  {
    title: "Train",
    href: "/shop/train",
    links: [
      { label: "Apparel", href: "/shop/train" },
      { label: "Hoodies & Tees", href: "/shop/train" },
      { label: "Shorts & Caps", href: "/shop/train" },
      { label: "Bottles & Gear", href: "/shop/train" },
    ],
  },
  {
    title: "Lift",
    href: "/shop/lift",
    links: [
      { label: "Equipment", href: "/shop/lift" },
      { label: "Recovery", href: "/shop/lift" },
      { label: "Best sellers", href: "/shop/best-sellers" },
      { label: "New arrivals", href: "/shop/new-arrivals" },
    ],
  },
];
