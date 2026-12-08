import React from "react";

export function ReturnArrow({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      className="rtl:-scale-x-100"
      aria-hidden="true"
    >
      <path
        d="M3.5 3.5V9.5H12.5M12.5 9.5L9.5 6.5M12.5 9.5L9.5 12.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PlusIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 3V13M3 8H13"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CloseIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M4 4L12 12M12 4L4 12"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function MenuIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M3.5 8H20.5M3.5 16H20.5"
        stroke="currentColor"
        strokeWidth="1.95"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SearchIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle
        cx="10.8"
        cy="10.8"
        r="6.6"
        stroke="currentColor"
        strokeWidth="1.95"
      />
      <path
        d="M15.8 15.8L20.4 20.4"
        stroke="currentColor"
        strokeWidth="1.95"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BagIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 8.2H19L17.9 19.6C17.83 20.28 17.26 20.8 16.58 20.8H7.42C6.74 20.8 6.17 20.28 6.1 19.6L5 8.2Z"
        stroke="currentColor"
        strokeWidth="1.95"
        strokeLinejoin="round"
      />
      <path
        d="M8.6 8.2V6.4C8.6 4.52 10.12 3 12 3C13.88 3 15.4 4.52 15.4 6.4V8.2"
        stroke="currentColor"
        strokeWidth="1.95"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function UserIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle
        cx="12"
        cy="7.8"
        r="3.7"
        stroke="currentColor"
        strokeWidth="1.95"
      />
      <path
        d="M4.6 20.2C5.25 16.6 8.2 14.5 12 14.5C15.8 14.5 18.75 16.6 19.4 20.2"
        stroke="currentColor"
        strokeWidth="1.95"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ArrowLeft({ size = 15 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      className="rtl:-scale-x-100"
      aria-hidden="true"
    >
      <path
        d="M12.5 8H3.5M3.5 8L7.5 4M3.5 8L7.5 12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowRight({ size = 15 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      className="rtl:-scale-x-100"
      aria-hidden="true"
    >
      <path
        d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ChevronDown({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M4 6L8 10L12 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TruckIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M2.5 5.5H12.5V13.5H2.5V5.5ZM12.5 8H15.5L17.5 10.5V13.5H12.5V8Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <circle cx="6" cy="14.5" r="1.5" stroke="currentColor" strokeWidth="1.35" />
      <circle cx="14.5" cy="14.5" r="1.5" stroke="currentColor" strokeWidth="1.35" />
    </svg>
  );
}

export function RefreshIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M15.8 7.5A6.2 6.2 0 0 0 4.8 6.5M4.2 12.5A6.2 6.2 0 0 0 15.2 13.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M16 4.2V7.6H12.6M4 15.8V12.4H7.4"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ShieldIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M10 2.8L16 5.2V9.8C16 13.4 13.5 16.3 10 17.5C6.5 16.3 4 13.4 4 9.8V5.2L10 2.8Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M7.5 10.2L9.2 11.9L12.7 8.4"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="14" height="14" rx="4" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="10" cy="10" r="3.2" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="14.2" cy="5.8" r="0.9" fill="currentColor" />
    </svg>
  );
}

export function TikTokIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M11.5 3.5V12.8C11.5 14.5 10.1 15.8 8.4 15.8C6.7 15.8 5.5 14.5 5.5 13C5.5 11.4 6.8 10.2 8.4 10.2C8.8 10.2 9.1 10.3 9.4 10.4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M11.5 4.2C12.3 5.9 13.8 7 15.6 7.2"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function YouTubeIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect x="2.5" y="4.8" width="15" height="10.4" rx="3" stroke="currentColor" strokeWidth="1.4" />
      <path d="M8.5 7.8L12.6 10L8.5 12.2V7.8Z" fill="currentColor" />
    </svg>
  );
}

export function FacebookIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M11.4 17V10.6H13.6L14 8H11.4V6.4C11.4 5.65 11.65 5.15 12.75 5.15H14.1V2.85C13.85 2.82 13.05 2.75 12.15 2.75C10.2 2.75 8.85 3.92 8.85 6.1V8H6.6V10.6H8.85V17H11.4Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PhoneIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M6.2 3.2H8.4L9.5 6.4L7.8 7.5C8.55 9.15 9.85 10.45 11.5 11.2L12.6 9.5L15.8 10.6V12.8C15.8 14.35 14.55 15.6 13 15.6C8.15 15.3 4.7 11.85 4.4 7C4.4 5.45 5.65 4.2 6.2 3.2Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MapPinIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M10 17C10 17 15 12.6 15 8.5C15 5.74 12.76 3.5 10 3.5C7.24 3.5 5 5.74 5 8.5C5 12.6 10 17 10 17Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="8.5" r="1.8" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

