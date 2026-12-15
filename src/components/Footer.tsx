import FooterLeft from "./FooterLeft";
import FooterRight from "./FooterRight";
import FooterBottom from "./FooterBottom";
import styles from "./styles/footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerBody}>
        <FooterLeft />
        <FooterRight />
      </div>
      <FooterBottom />
    </footer>
  );
}
