import Image from "next/image";
import IMAGE from "@/public/images/banners/firefly.png";
import styles from "./styles/hero-right-side.module.css";

export default function RightSide() {
  return (
    <aside className={styles.hero_right}>
      <div className={styles.hero_image_frame}>
        <span className={styles.hero_sticker}>
          little joys
          <br />
          inside
        </span>
        <Image
          src={IMAGE}
          alt="A smiling child in a pink outfit carrying colorful shopping bags"
          fill
          sizes="(max-width: 900px) 100vw, 50vw"
          priority
          className={styles.hero_image}
        />
      </div>
      <div className={styles.hero_floating_note}>
        <span className={styles.hero_floating_icon} aria-hidden="true">
          ✦
        </span>
        <span>
          <strong>Comfy by nature</strong>
          <small>Ready for play, all day</small>
        </span>
      </div>
    </aside>
  );
}
