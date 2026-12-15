import styles from "./styles/productsSkeleton.module.css";

export default function ProductsSkeleton() {
  return (
    <div className={styles.products_grid}>
      {Array.from({ length: 8 }).map((_, index) => (
        <div className={styles.product_skeleton} key={index}>
          <div className={styles.skeleton_image} />

          <div className={styles.skeleton_content}>
            <div className={styles.skeleton_title} />
            <div className={styles.skeleton_price} />
            <div className={styles.skeleton_button} />
          </div>
        </div>
      ))}
    </div>
  );
}
