import Link from "next/link";
import { ReactNode } from "react";
import styles from "./styles/button.module.css";

export function LinkButton({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`${styles.button_logIn}${className ? ` ${className}` : ""}`}>
      {children}
    </Link>
  );
}
