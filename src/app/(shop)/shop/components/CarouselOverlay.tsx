import { CarouselOverlayProps } from "@/src/types/types";
import styles from "../styles/carouselOverlay.module.css";

export default function CarouselOverlay({
  images,
  current,
}: CarouselOverlayProps) {
  const activeImage = images[current];

  if (!activeImage) return null;

  return (
    <div className={styles.carousel_overlay}>
      <span>DISCOVER SOMETHING NEW</span>

      <div key={current} className={styles.overlay_text_content}>
        <h2>{activeImage.title}</h2>
        <p>{activeImage.description}</p>
      </div>
    </div>
  );
}
