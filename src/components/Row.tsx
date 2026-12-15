import { MainLayout } from "@/src/types/types";
import styles from "@/src/components/styles/row.module.css";

export default function Row({ children }: MainLayout) {
  return <div className={styles.row}>{children}</div>;
}
