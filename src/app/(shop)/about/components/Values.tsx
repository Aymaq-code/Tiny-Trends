import { values } from "@/public/contents/contents";
import SectionHead from "@/src/components/SectionHead";
import styles from "../styles/page.module.css";
import ScrollRevealContents from "@/src/app/components/ScrollRevealContents";

export default function Values() {
  return (
    <div className={styles.about_values}>
      <SectionHead
        eyebrow="What we stand for"
        title1="Our"
        title2="values"
        text="Our values shape everything we do, bringing more joy, care, and meaning to childhood."
      />
      <ScrollRevealContents
        className={styles.about_values__grid}
        stagger={0.12}
        duration={0.65}
        y={20}>
        {values.map(({ icon: Icon, title, text }) => (
          <div
            key={title}
            className={styles.about_values__card}
            data-reveal>
            <div className={styles.about_values__icon_wrap}>
              <Icon className={styles.about_values__icon} />
            </div>
            <h3 className={styles.about_values__title}>{title}</h3>
            <p className={styles.about_values__text}>{text}</p>
          </div>
        ))}
      </ScrollRevealContents>
    </div>
  );
}
