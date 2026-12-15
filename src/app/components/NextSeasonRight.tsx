import { LinkButton } from "@/src/ui/LinkButton";
import styles from "./styles/next-season-right.module.css";
import ScrollRevealContents from "./ScrollRevealContents";

export default function NextSeasonRight() {
  return (
    <aside className={styles.next_season_right}>
      <ScrollRevealContents
        className={styles.next_season_right__content}
        stagger={0.12}
        duration={0.65}
        y={18}>
        <h3 className={styles.next_season_right__eyebrow} data-reveal>
          <span aria-hidden="true"></span>
          <span>Playful prices, for a little while</span>
        </h3>

        <h2 className={styles.next_season_right__title} data-reveal>
          <span>Season of</span> <span>Little Savings</span>
        </h2>

        <h3 className={styles.next_season_right__discount} data-reveal>
          <span>Up to 25%</span> <span>off</span>
        </h3>

        <p className={styles.next_season_right__text} data-reveal>
          Find the next favorite outfit for less. Sweet styles, comfy fits, and
          happy little price tags.
        </p>

        <div data-reveal>
          <LinkButton href="/shop">
            Shop the sale <span aria-hidden="true">↗</span>
          </LinkButton>
        </div>
      </ScrollRevealContents>
    </aside>
  );
}
