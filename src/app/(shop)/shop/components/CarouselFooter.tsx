import { CarouselControlsProps } from "@/src/types/types";
import styles from "../styles/carouselFooter.module.css";

export default function CarouselFooter({
  images,
  current,
  setCurrent,
}: CarouselControlsProps) {
  return (
    <div className={styles.carousel_footer_container}>
      {/* Carousel Dots */}
      <div
        className={styles.carousel_dots}
        role="tablist"
        aria-label="Carousel Navigation">
        {images.map((image, index) => (
          <button
            type="button"
            key={image.id}
            className={`${styles.dot} ${current === index ? `${styles.active}` : ""}`}
            onClick={() => setCurrent(index)}
            aria-label={`Go to slide ${index + 1}: ${image.title}`}
            aria-selected={current === index}
            role="tab"
          />
        ))}
      </div>

      {/* Counter */}
      <div className={styles.carousel_counter} aria-live="polite">
        <span>{String(current + 1).padStart(2, "0")}</span>
        <span className={styles.counter_line} aria-hidden="true" />
        <span>{String(images.length).padStart(2, "0")}</span>
      </div>
    </div>
  );
}
