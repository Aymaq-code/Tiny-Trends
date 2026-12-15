import type { Metadata } from "next";
import Link from "next/link";
import styles from "./styles/notFound.module.css";
import B_styles from "@/src/ui/styles/button.module.css";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you requested could not be found on TinyTrends.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className={styles.nf_container}>
      <div className={styles.nf_card}>
        <div className={styles.nf_badge}>404</div>

        <h2 className={styles.nf_title}>Page Not Found</h2>

        <p className={styles.nf_description}>
          Sorry, we couldn&apos;t find the page you&apos;re looking for. It may
          have been moved, deleted, or never existed.
        </p>

        <Link href="/" className={B_styles.nf_button}>
          <span>Return Home</span>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </Link>
      </div>
    </main>
  );
}
