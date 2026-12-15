import Image from "next/image";
import IMAGE from "@/public/images/banners/nextSeasonImg.webp";
import styles from "./styles/next-season-left.module.css";

export default function NextSeasonLeft() {
  return (
    <div className={styles.next_season_left}>
      <Image
        src={IMAGE}
        fill
        sizes="(max-width: 760px) 100vw, 50vw"
        alt="A cheerful collection of colorful kids' clothes and shoes"
      />

      <p className={styles.sale_image_label}>
        <span>A little color goes a long way</span>
      </p>
    </div>
  );
}
