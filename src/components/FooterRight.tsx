import { navLinks, partners } from "@/public/contents/contents";
import Link from "next/link";
import styles from "./styles/footer.module.css";

export default function FooterRight() {
  return (
    <div className={styles.footerRight}>
      {/* SITE MAP */}
      <div className={styles.footerCol}>
        <h3>Sitemap</h3>
        {navLinks.map((nav) => (
          <Link key={nav.label} href={nav.href}>
            {nav.label}
          </Link>
        ))}
      </div>

      {/* PARTNERS */}
      <div className={styles.footerCol}>
        <h3>Partners</h3>
        {partners.map((par) => (
          <span key={par.label} className={styles.link}>
            {par.label}
          </span>
        ))}
      </div>

      {/* ADDRESS */}
      <div className={styles.footerCol}>
        <h3>Address</h3>

        <div className={styles.addressBlock}>
          <div className={styles.addressGroup}>
            <p>Kabul Afghanistan</p>
            <p>Shari Naw | Ansari</p>
          </div>
          <div className={styles.addressGroup}>
            <p>Mazari Sharif | Afghanistan</p>
            <p>Abas Market | Rawza</p>
          </div>
        </div>

        <div className={styles.contactRow}>
          <span>Phone number:</span> <span>+93708760475</span>
        </div>
        <div className={styles.contactRow}>
          <span>WhatsApp:</span> <span>+93708760475</span>
        </div>
      </div>
    </div>
  );
}
