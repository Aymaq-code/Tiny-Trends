"use client";

import ShopFilterBar from "./ShopFilterBar";
import { useProducts } from "@/src/app/hooks/useProducts";
import { FilterCategory } from "@/src/ui/Filter";
import { useMemo, useState } from "react";
import { Product } from "@/src/types/types";
import ProductGrid from "./ProductGrid";
import Pagination from "@/src/ui/Pagination";
import ProductsSkeleton from "@/src/ui/ProductsSkeleton";
import ProductsError from "@/src/ui/ProductsError";
import ScrollRevealContents from "@/src/app/components/ScrollRevealContents";

type SortOrder = "featured" | "lowest" | "highest";

function getPrice(product: Product) {
  return product.cost * (1 - (product.discount ?? 0) / 100);
}

const ITEMS_PER_PAGE = 8;

export default function ShopContents() {
  const { isLoading, error, allProducts, refetch } = useProducts();

  const [activeFilter, setActiveFilter] = useState<FilterCategory>("all");
  const [activeSort, setActiveSort] = useState<SortOrder>("featured");

  const [currentPage, setCurrentPage] = useState(0);

  const [prevFilter, setPrevFilter] = useState(activeFilter);
  const [prevSort, setPrevSort] = useState(activeSort);

  if (activeFilter !== prevFilter || activeSort !== prevSort) {
    setPrevFilter(activeFilter);
    setPrevSort(activeSort);
    setCurrentPage(0);
  }

  const categories = useMemo(
    () =>
      Array.from(
        new Set(
          allProducts
            .map((product) => product.category?.trim())
            .filter((category): category is string => Boolean(category)),
        ),
      ),
    [allProducts],
  );

  const filteredAndSortedProducts = useMemo(() => {
    const filtered = allProducts.filter((product) => {
      switch (activeFilter) {
        case "new":
          return product.new === true;
        case "discounted":
          return (product.discount ?? 0) > 0;
        case "available":
          return product.available === true;
        default:
          if (activeFilter.startsWith("category:")) {
            return (
              product.category?.trim().toLowerCase() ===
              activeFilter.slice("category:".length).toLowerCase()
            );
          }
          return true;
      }
    });

    if (activeSort === "featured") {
      return filtered;
    }

    return [...filtered].sort((a, b) => {
      const priceDifference = getPrice(a) - getPrice(b);
      return activeSort === "lowest" ? priceDifference : -priceDifference;
    });
  }, [allProducts, activeFilter, activeSort]);

  const itemOffset = currentPage * ITEMS_PER_PAGE;
  const currentItems = filteredAndSortedProducts.slice(
    itemOffset,
    itemOffset + ITEMS_PER_PAGE,
  );
  const pageCount = Math.ceil(
    filteredAndSortedProducts.length / ITEMS_PER_PAGE,
  );

  if (isLoading) return <ProductsSkeleton />;

  if (error) return <ProductsError onRetry={refetch} />;

  return (
    <div>
      <ScrollRevealContents stagger={0} duration={0.65} y={18}>
        <div data-reveal>
          <ShopFilterBar
            activeFilter={activeFilter}
            activeSort={activeSort}
            categories={categories}
            onFilterChange={setActiveFilter}
            onSortChange={setActiveSort}
          />
        </div>
      </ScrollRevealContents>
      <ProductGrid products={currentItems} />

      {pageCount > 1 && (
        <ScrollRevealContents stagger={0} duration={0.6} y={16}>
          <div data-reveal>
            <Pagination
              pageCount={pageCount}
              currentPage={currentPage}
              onPageChange={setCurrentPage}
            />
          </div>
        </ScrollRevealContents>
      )}
    </div>
  );
}
