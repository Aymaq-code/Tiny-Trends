"use client";

import { navLinks } from "@/public/contents/contents";
import Link from "next/link";
import styles from "@/src/components/styles/mobileMneu.module.css";

type MobileMenuProps = {
  isOpen: boolean;
};

export default function MobileMenu({ isOpen }: MobileMenuProps) {
  return (
    <div
      id="site-navigation"
      className={`${styles.menu} ${isOpen ? styles.open : ""}`}
      aria-hidden={!isOpen}
      inert={!isOpen}>
      <ul>
        {navLinks.map((link) => (
          <li key={link.href}>
            <Link href={link.href}>{link.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
