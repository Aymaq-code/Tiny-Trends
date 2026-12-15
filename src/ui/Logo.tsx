import { Heart } from "lucide-react";
import Link from "next/link";
import styles from "@/src/ui/styles/logo.module.css";

export default function Logo() {
  return (
    <Link href="/" className={styles.logo} aria-label="TinyTrends home">
      <Heart aria-hidden="true" strokeWidth={1.9} />
      <span>TinyTrends</span>
    </Link>
  );
}
