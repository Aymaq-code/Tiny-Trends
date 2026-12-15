import Image from "next/image";
import HEAD_IMAGE from "@/public/images/banners/contact-head-img.webp";
import styles from "../styles/page.module.css";
import ScrollRevealContents from "@/src/app/components/ScrollRevealContents";

export default function Head() {
  return (
    <header className={styles.contact_us_head}>
      <Image src={HEAD_IMAGE} fill alt="head image" />
      <ScrollRevealContents
        className={styles.contact_us_head__label}
        stagger={0.12}
        duration={0.7}
        y={18}>
        <h2 data-reveal>Contact Us</h2>
        <p data-reveal>
          Have questions or need assistance? We&apos;re here to help! Reach out
          to us and let&apos;s make something great together.
        </p>
      </ScrollRevealContents>
    </header>
  );
}
