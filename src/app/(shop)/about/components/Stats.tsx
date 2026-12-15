import { stats } from "@/public/contents/contents";
import SectionHead from "@/src/components/SectionHead";
import styles from "../styles/page.module.css";
import ScrollRevealContents from "@/src/app/components/ScrollRevealContents";

export default function Stats() {
  return (
    <div className={styles.about_status}>
      <div className={styles.about_status__inner}>
        {/* Heading */}
        <SectionHead
          eyebrow="Growing with love"
          title1="Little things"
          title2="Big happiness"
          text="Making every little moment special for families."
        />
        {/* Stats */}
        <ScrollRevealContents
          className={styles.about_status__grid}
          stagger={0.12}
          duration={0.65}
          y={20}>
          {stats.map((stat) => (
            <div
              key={stat.label}
              className={styles.about_status__card}
              data-reveal>
              <div className={styles.about_status__card_head}>
                <span className={styles.about_status__value}>{stat.value}</span>

                <span className={styles.about_status__symbol}>
                  {stat.symbol}
                </span>
              </div>

              <p className={styles.about_status__label}>{stat.label}</p>

              <div className={styles.about_status__bar} />
            </div>
          ))}
        </ScrollRevealContents>
      </div>
    </div>
  );
}
