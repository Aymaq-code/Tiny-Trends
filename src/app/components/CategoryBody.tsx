import { categories } from "@/public/contents/contents";
import CategoryCard from "./CategoryCard";
import ScrollRevealContents from "./ScrollRevealContents";
import styles from "./styles/category-body.module.css";

export default function CategoryBody() {
  return (
    <ScrollRevealContents
      className={styles.body}
      stagger={0.16}
      duration={0.7}
      y={24}>
      <div className={styles.category_reveal_item} data-reveal>
        <CategoryCard {...categories[0]} />
      </div>

      <div className={styles.category_reveal_item} data-reveal>
        <CategoryCard {...categories[1]} />
      </div>

      <div className={styles.cat2_stack}>
        <div className={styles.category_reveal_item} data-reveal>
          <CategoryCard {...categories[2]} />
        </div>
        <div className={styles.category_reveal_item} data-reveal>
          <CategoryCard {...categories[3]} />
        </div>
      </div>
    </ScrollRevealContents>
  );
}
