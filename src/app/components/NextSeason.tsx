import NextSeasonLeft from "./NextSeasonLeft";
import NextSeasonRight from "./NextSeasonRight";
import styles from "./styles/next-season.module.css";

export default function NextSeason() {
  return (
    <section className={styles.next_season} id="seasonal">
      <NextSeasonLeft />
      <NextSeasonRight />
    </section>
  );
}
