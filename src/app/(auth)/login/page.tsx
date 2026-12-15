import type { Metadata } from "next";
import { LoginForm } from "./components/LoginForm";
import styles from "./styles/page.module.css";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to your TinyTrends account to continue shopping.",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <main className={styles.page}>
      <div className={styles.glow} aria-hidden="true" />
      <LoginForm />
    </main>
  );
}
