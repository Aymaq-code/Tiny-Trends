"use client";
import styles from "../app/(shop)/shop/styles/shop-filter-bar.module.css";

type SortOrder = "featured" | "lowest" | "highest";

const SORTS = [
  { id: "featured", label: "Featured" },
  { id: "lowest", label: "Price ↑" },
  { id: "highest", label: "Price ↓" },
] as const;

type SortByProps = {
  active: SortOrder;
  onChange: (sort: SortOrder) => void;
};

export default function SortBy({ active, onChange }: SortByProps) {
  return (
    <div className={styles.sortBy}>
      <span className={styles.sortBy__label}>Sort by</span>
      <div
        className={styles.sortBy__group}
        role="radiogroup"
        aria-label="Sort by">
        {SORTS.map((s) => (
          <button
            key={s.id}
            type="button"
            role="radio"
            aria-checked={active === s.id}
            className={styles.sortBy__opt}
            data-active={active === s.id ? "" : undefined}
            onClick={() => onChange(s.id)}>
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}
