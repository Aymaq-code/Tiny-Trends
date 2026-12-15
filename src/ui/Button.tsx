import type { ButtonHTMLAttributes, ReactNode } from "react";
import styles from "@/src/ui/styles/button.module.css";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
};

export default function Button({
  children,
  type = "button",
  className,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`${styles.button_logIn}${className ? ` ${className}` : ""}`}
      {...rest}>
      {children}
    </button>
  );
}
