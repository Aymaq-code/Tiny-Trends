"use client";

import { useState, type ReactNode } from "react";
import { navLinks } from "@/public/contents/contents";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/src/ui/Logo";
import Cart from "@/src/ui/Cart";
import Row from "./Row";
import HamburgerButton from "./HamburgerButton";
import MobileMenu from "./MobileMenu";
import { useLockBodyScroll } from "./hooks/useLockBodyScroll";
import styles from "@/src/components/styles/navbar.module.css";
import { isActiveNavLink } from "@/src/lib/utils";

type NavbarClientProps = {
  authContent: ReactNode;
};

export default function NavbarClient({ authContent }: NavbarClientProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  useLockBodyScroll(isOpen);

  return (
    <nav className={styles.navbar}>
      <Logo />

      <ul className={styles.nav_links}>
        {navLinks.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              aria-current={isActiveNavLink(pathname, link.href) ? "page" : undefined}
              className={
                isActiveNavLink(pathname, link.href)
                  ? styles.nav_link_active
                  : undefined
              }>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>

      <MobileMenu
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        pathname={pathname}
      />

      <Row>
        <Cart />
        <div>{authContent}</div>
        <HamburgerButton isOpen={isOpen} setIsOpen={setIsOpen} />
      </Row>
    </nav>
  );
}
