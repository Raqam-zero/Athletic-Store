"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PlusIcon } from "./Icons";
import styles from "./Accordion.module.css";

interface AccordionListProps {
  children: React.ReactNode;
  className?: string;
}

export function AccordionList({ children, className }: AccordionListProps) {
  return (
    <div
      className={
        className ? `${styles.accordionList} ${className}` : styles.accordionList
      }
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
    <div className={styles.accordionItem}>
      <button
        type="button"
        className={styles.accordionTrigger}
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <span className={titleClassName}>{title}</span>
        <span
          className={`${styles.accordionIcon} ${
            isOpen ? styles.accordionIconOpen : ""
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
            <div className={styles.accordionBody}>{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
