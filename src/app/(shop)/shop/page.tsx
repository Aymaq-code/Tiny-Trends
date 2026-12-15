import SectionHead from "@/src/components/SectionHead";

import ShopContents from "./components/ShopContents";
import Carousel from "./components/Carousel";
import { images } from "@/public/contents/contents";

import styles from "./styles/page.module.css";
import type { Metadata } from "next";
import ScrollRevealContents from "@/src/app/components/ScrollRevealContents";

export const metadata: Metadata = {
  title: "Shop Kids’ Clothing & Shoes",
  description:
    "Browse kids’ and baby clothes and shoes at TinyTrends. Find new styles, discounts, and available pieces for every little moment.",
};

export default function ShopPage() {
  return (
    <section className={styles.shopPage}>
      <SectionHead
        eyebrow="Spring Edit"
        title1="Shop the"
        title2="Collection"
        text="Hand-finished pieces, cut in small runs. Filter by category or sort by price."
      />

      <ShopContents />

      <ScrollRevealContents duration={0.75} y={24}>
        <div data-reveal>
          <Carousel images={images} />
        </div>
      </ScrollRevealContents>
    </section>
  );
}
