"use client";

import { navLinks } from "@/public/contents/contents";
import Link from "next/link";
import styles from "@/src/components/styles/mobileMneu.module.css";
import { isActiveNavLink } from "@/src/lib/utils";

type MobileMenuProps = {
  isOpen: boolean;
  onClose: () => void;
  pathname: string;
};

export default function MobileMenu({
  isOpen,
  onClose,
  pathname,
}: MobileMenuProps) {
  return (
    <div
      id="site-navigation"
      className={`${styles.menu} ${isOpen ? styles.open : ""}`}
      aria-hidden={!isOpen}
      inert={!isOpen}>
      <ul>
        {navLinks.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              onClick={onClose}
              aria-current={isActiveNavLink(pathname, link.href) ? "page" : undefined}
              className={
                isActiveNavLink(pathname, link.href)
                  ? styles.menu_link_active
                  : undefined
              }>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
