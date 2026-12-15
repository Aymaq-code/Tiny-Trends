import type { Metadata } from "next";
import SignUpForm from "./components/SignUpForm";
import styles from "./styles/page.module.css";

export const metadata: Metadata = {
  title: "Create an account",
  description:
    "Create a TinyTrends account to save your favorites and shop kids’ and baby clothing and shoes.",
  robots: { index: false, follow: false },
};

export default function SignUpPage() {
  return (
    <main className={styles.page}>
      <div className={styles.glow} aria-hidden="true" />
      <SignUpForm />
    </main>
  );
}
