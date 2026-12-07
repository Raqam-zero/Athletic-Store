"use client";

import React, { type ReactNode } from "react";
import { usePathname } from "next/navigation";

const BARE_ROUTES = ["/login"];

interface StorefrontChromeProps {
  header: ReactNode;
  footer: ReactNode;
  children: ReactNode;
}

export function StorefrontChrome({
  header,
  footer,
  children,
}: StorefrontChromeProps) {
  const pathname = usePathname();
  const isBare = BARE_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );

  if (isBare) {
    return <main className="min-h-screen">{children}</main>;
  }

  return (
    <>
      {header}
      <main>{children}</main>
      {footer}
    </>
  );
}
