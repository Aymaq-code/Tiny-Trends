"use client";

import ReactPaginate from "react-paginate";
import styles from "./styles/pagination.module.css";

interface PaginationProps {
  pageCount: number;
  currentPage: number;
  onPageChange: (selectedPage: number) => void;
}

export default function Pagination({
  pageCount,
  currentPage,
  onPageChange,
}: PaginationProps) {
  if (pageCount <= 1) return null;

  // Clamp so forcePage never exceeds range (avoids react-paginate warning)
  const safePage = Math.min(Math.max(currentPage, 0), pageCount - 1);

  const handlePageClick = (event: { selected: number }) => {
    onPageChange(event.selected);

    const shopSection = document.getElementById("shop");
    if (shopSection) {
      shopSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <ReactPaginate
      breakLabel="…"
      nextLabel="›"
      previousLabel="‹"
      onPageChange={handlePageClick}
      pageRangeDisplayed={4}
      marginPagesDisplayed={1}
      pageCount={pageCount}
      renderOnZeroPageCount={null}
      forcePage={safePage}
      // container / link styles
      containerClassName={styles.pagination}
      pageLinkClassName={styles.page_num}
      previousLinkClassName={styles.page_num}
      nextLinkClassName={styles.page_num}
      breakLinkClassName={styles.page_num}
      // state classes (apply to <a>)
      activeLinkClassName={styles.active}
      disabledLinkClassName={styles.disabled}
      // aria
      ariaLabelBuilder={(page, selected) =>
        selected ? `Page ${page} is your current page` : `Go to page ${page}`
      }
    />
  );
}
