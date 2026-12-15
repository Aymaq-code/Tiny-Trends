import { FileExclamationPoint } from "lucide-react";
import styles from "./styles/products-error.module.css";

type ProductsErrorProps = {
  onRetry: () => void;
};

export default function ProductsError({ onRetry }: ProductsErrorProps) {
  return (
    <div className={styles.error}>
      <FileExclamationPoint />
      <div>
        <p>Unable to load products!</p>

        <button onClick={onRetry}>Try again</button>
      </div>
    </div>
  );
}
