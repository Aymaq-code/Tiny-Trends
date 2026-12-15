import { CarouselArrowProps } from "@/src/types/types";
import styles from "../styles/page.module.css";

export default function CarouselArrowBtns({
  imagesLength,
  setCurrent,
}: CarouselArrowProps) {
  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % imagesLength);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + imagesLength) % imagesLength);
  };

  return (
    <div className={styles.carousel_arrows_container}>
      <button
        type="button"
        className={`${styles.carousel_btn} ${styles.prev}`}
        onClick={prevSlide}
        aria-label="Previous image">
        &#10094;
      </button>

      <button
        type="button"
        className={`${styles.carousel_btn} ${styles.next}`}
        onClick={nextSlide}
        aria-label="Next image">
        &#10095;
      </button>
    </div>
  );
}
