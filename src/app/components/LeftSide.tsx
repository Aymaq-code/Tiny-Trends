import { ArrowUpRight } from "lucide-react";
import { LinkButton } from "@/src/ui/LinkButton";
import styles from "./styles/hero-left-side.module.css";

export default function LeftSide() {
  return (
    <aside className={styles.leftSide}>
      <div className={styles.leftSide_content}>
        <p className={styles.hero_eyebrow}>
          <span aria-hidden="true">✳</span> Little looks, lots of love
        </p>

        <div className={styles.leftSide_content_text}>
          <h1>Big days start with little outfits.</h1>
          <h2>Easy-to-love clothes and shoes for every little adventure.</h2>
          <p>
            Play-ready pieces, feel-good fabrics, and tiny details made for
            growing up in style.
          </p>
        </div>

        <div className={styles.hero_actions}>
          <LinkButton href="/hope">
            Shop the collection
            <ArrowUpRight
              className={styles.arrow}
              size={18}
              aria-hidden="true"
            />
          </LinkButton>

          <span className={styles.hero_note}>
            <span aria-hidden="true">♡</span> Made for the everyday magic
          </span>
        </div>
      </div>
    </aside>
  );
}
