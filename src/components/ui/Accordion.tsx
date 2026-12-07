"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PlusIcon } from "./Icons";

interface AccordionListProps {
  children: React.ReactNode;
  className?: string;
}

export function AccordionList({ children, className }: AccordionListProps) {
  return (
    <div
      className={`mt-2 border-t border-line${className ? ` ${className}` : ""}`}
    >
      {children}
    </div>
  );
}

interface AccordionItemProps {
  title: React.ReactNode;
  isOpen: boolean;
  onToggle: () => void;
  titleClassName?: string;
  children: React.ReactNode;
}

export function AccordionItem({
  title,
  isOpen,
  onToggle,
  titleClassName,
  children,
}: AccordionItemProps) {
  return (
    <div className="border-b border-line">
      <button
        type="button"
        className="w-full py-[18px] flex items-center justify-between text-[15px] font-medium text-fg text-left"
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <span className={titleClassName}>{title}</span>
        <span
          className={`w-7 h-7 rounded-full border border-line inline-flex items-center justify-center shrink-0 transition-transform duration-250 ease-[var(--ease-expo)] ${
            isOpen ? "rotate-45" : ""
          }`}
        >
          <PlusIcon size={12} />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              duration: 0.28,
              ease: [0.16, 1, 0.3, 1],
            }}
            style={{ overflow: "hidden" }}
          >
            <div className="pb-[18px] text-[14px] leading-[1.55] text-fg-secondary">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
