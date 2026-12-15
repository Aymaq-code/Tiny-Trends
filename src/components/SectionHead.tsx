import type { HeadProps } from "@/src/types/types";
import styles from "./styles/section-head.module.css";
import ScrollRevealContents from "../app/components/ScrollRevealContents";

export default function SectionHead({
  eyebrow,
  title1,
  title2,
  text,
}: HeadProps) {
  return (
    <header>
      <ScrollRevealContents stagger={0.2} duration={0.75}>
        <div className={styles.section_head}>
          <span className={styles.section_head_eyebrow} data-reveal>
            {eyebrow}
          </span>

          <h2 data-reveal>
            {title1} <span>{title2}</span>
          </h2>

          <p data-reveal>{text}</p>
        </div>
      </ScrollRevealContents>
    </header>
  );
}
