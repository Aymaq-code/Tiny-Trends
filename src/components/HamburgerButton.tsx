"use client";

import { HamburgerButtonProps } from "@/src/types/types";
import styles from "@/src/ui/styles/button.module.css";

export default function HamburgerButton({
  isOpen,
  setIsOpen,
}: HamburgerButtonProps) {
  return (
    <button
      type="button"
      className={`${styles.hamburger} ${isOpen ? styles.open : ""}`}
      onClick={() => setIsOpen((prev) => !prev)}
      aria-label={isOpen ? "Close menu" : "Open menu"}
      aria-expanded={isOpen}
      aria-controls="site-navigation">
      <span />
      <span />
      <span />
    </button>
  );
}
