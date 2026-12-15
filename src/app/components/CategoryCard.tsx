import { CategoryCardProps } from "@/src/types/types";
import Image from "next/image";
import styles from "./styles/category-body.module.css";
import { LinkButton } from "@/src/ui/LinkButton";

export default function CategoryCard({
  image,
  alt,
  label,
  title,
  description,
}: CategoryCardProps) {
  return (
    <div className={styles.cat_card}>
      <Image
        fill
        src={image}
        alt={alt}
        sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
        className={styles.cat_card_img}
      />

      <div className={styles.cat_card_img_overlay} />

      <div className={styles.cat_card_details}>
        <span className={styles.cat_card_label}>{label}</span>

        <h3>{title}</h3>

        <p>{description}</p>

        <LinkButton href={"/shop"} className={styles.cat_card_link}>
          <span>View all</span>
          <span className={styles.cat_card_arrow} aria-hidden="true">
            ↗
          </span>
        </LinkButton>
      </div>
    </div>
  );
}
