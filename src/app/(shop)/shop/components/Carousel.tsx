"use client";

import { useState } from "react";
import Image from "next/image";
import { CarouselProps } from "@/src/types/types";

import CarouselOverlay from "./CarouselOverlay";
import CarouselArrowBtns from "./CarouselArrowBtns";
import CarouselFooter from "./CarouselFooter";

import styles from "../styles/page.module.css";

export default function Carousel({ images }: CarouselProps) {
  const [current, setCurrent] = useState<number>(0);

  // Map raw position -> scoped class name
  const positionClass = {
    active: styles.active,
    prev: styles.prev,
    next: styles.next,
    hidden: styles.hidden,
  };

  return (
    <section className={styles.carousel} aria-label="Product Carousel">
      <CarouselOverlay images={images} current={current} />

      <div className={styles.carousel_scene}>
        {images.map((image, index) => {
          let position: "active" | "prev" | "next" | "hidden" = "hidden";

          if (index === current) {
            position = "active";
          } else if (index === (current - 1 + images.length) % images.length) {
            position = "prev";
          } else if (index === (current + 1) % images.length) {
            position = "next";
          }

          return (
            <div
              key={image.id}
              className={`${styles.carousel_card} ${positionClass[position]}`}>
              <Image
                fill
                src={image.src}
                alt={image.title}
                className={styles.carousel_image}
                sizes="(max-width: 768px) 100vw, 400px"
                priority={position === "active"}
              />
            </div>
          );
        })}
      </div>

      <CarouselArrowBtns imagesLength={images.length} setCurrent={setCurrent} />

      <CarouselFooter
        images={images}
        current={current}
        setCurrent={setCurrent}
      />
    </section>
  );
}
