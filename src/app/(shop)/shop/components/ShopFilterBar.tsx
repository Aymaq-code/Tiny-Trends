"use client";

import Filter, { FilterCategory } from "@/src/ui/Filter";
import SortBy from "@/src/ui/SortBy";
import styles from "../styles/shop-filter-bar.module.css";

type SortOrder = "featured" | "lowest" | "highest";

type ShopFilterBarProps = {
  activeFilter: FilterCategory;
  activeSort: SortOrder;
  categories: string[];
  onFilterChange: (category: FilterCategory) => void;
  onSortChange: (sort: SortOrder) => void;
};

export default function ShopFilterBar({
  activeFilter,
  activeSort,
  categories,
  onFilterChange,
  onSortChange,
}: ShopFilterBarProps) {
  return (
    <div className={styles.shop_filter_bar}>
      <Filter
        active={activeFilter}
        categories={categories}
        onChange={onFilterChange}
      />
      <SortBy active={activeSort} onChange={onSortChange} />
    </div>
  );
}
