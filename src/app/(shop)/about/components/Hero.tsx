import { ArrowRight, Star } from "lucide-react";
import Image from "next/image";
import styles from "../styles/page.module.css";
import { LinkButton } from "@/src/ui/LinkButton";
import ScrollRevealContents from "@/src/app/components/ScrollRevealContents";

export default function Hero() {
  return (
    <div className={styles.about_hero}>
      <ScrollRevealContents
        className={styles.about_hero__inner}
        stagger={0.12}
        duration={0.7}
        y={22}>
        <div className={styles.about_hero__copy}>
          <p className={styles.about_hero__label} data-reveal>
            <span /> About TinyTrends
          </p>
          <h1 className={styles.about_hero__title} data-reveal>
            Little clothes big stories
          </h1>
          <p className={styles.about_hero__text} data-reveal>
            We started TinyTrends with one simple belief: kids deserve clothes
            that are as soft, bright and free-spirited as they are.
          </p>

          <div data-reveal>
            <LinkButton href="#story">
              Read our story{" "}
              <ArrowRight className={styles.about_hero__cta_icon} />
            </LinkButton>
          </div>
        </div>
        <div className={styles.about_hero__media} data-reveal>
          <Image
            src="/images/banners/about-hero.jpg"
            alt="Happy kids in pastel outfits at the TinyTrends boutique"
            width={1280}
            height={1024}
            className={styles.about_hero__image}
          />
          <div className={styles.about_hero__note}>
            <div className={styles.about_hero__stars}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className={styles.about_hero__star} />
              ))}
            </div>
            <span className={styles.about_hero__note_text}>
              Loved by 50K+ parents
            </span>
          </div>
        </div>
      </ScrollRevealContents>
    </div>
  );
}
