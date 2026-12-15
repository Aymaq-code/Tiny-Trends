import { partners } from "@/public/contents/contents";
import SectionHead from "../../components/SectionHead";
import styles from "./styles/sponsors.module.css";
import ScrollRevealContents from "./ScrollRevealContents";

export default function Sponsors() {
  return (
    <section className={styles.sponsors} aria-label="Featured brands">
      <SectionHead
        eyebrow="OUR BRAND FAMILY"
        title1="Little brands"
        title2="big love"
        text="A few of the wonderful names making little moments special."
      />
      <ScrollRevealContents stagger={0.12} duration={0.65} y={24}>
        <div className={styles.sponsors__container}>
          {partners.map((brand, index) => (
            <div
              key={brand.label}
              className={styles.sponsor_reveal}
              data-reveal>
              <div className={styles.sponsor_item}>
                <span className={styles.sponsor_index}>0{index + 1}</span>
                <span className={styles.sponsor_wordmark}>{brand.label}</span>
                <span className={styles.sponsor_dot} />
              </div>
            </div>
          ))}
        </div>
      </ScrollRevealContents>

      <div className={styles.sponsors__footer}>
        <p>GOOD THINGS GROW TOGETHER</p>
      </div>
    </section>
  );
}
