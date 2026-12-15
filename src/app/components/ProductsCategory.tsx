import SectionHead from "@/src/components/SectionHead";
import CategoryBody from "./CategoryBody";
import CategoryFooter from "./CategoryFooter";
import styles from "./styles/products-category.module.css";

export default function ProductsCategory() {
  return (
    <section className={styles.product_category}>
      <SectionHead
        eyebrow="FIND THEIR FAVORITE"
        title1="Shop by"
        title2="Categories"
        text="Little styles, big personalities. Find something they'll love."
      />

      <CategoryBody />
      <CategoryFooter />
    </section>
  );
}
