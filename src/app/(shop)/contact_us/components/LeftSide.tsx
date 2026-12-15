import WhatsAppIcon from "@/public/icons/WhatsAppIcon";
import { Mail, Phone, Store } from "lucide-react";
import styles from "../styles/page.module.css";
import ScrollRevealContents from "@/src/app/components/ScrollRevealContents";

export default function LeftSide() {
  return (
    <aside className={styles.contact_body__left}>
      <ScrollRevealContents
        className={styles.contact_body__cards}
        stagger={0.12}
        duration={0.65}
        y={18}>
        <div className={styles.contact_body__card} data-reveal>
          <Phone />
          <h3>Phone</h3>
          <h3>+93708760475</h3>
        </div>

        {/* WhatsApp card */}
        <div className={styles.contact_body__card} data-reveal>
          <WhatsAppIcon size={28} color="#8c918e" />
          <h3>WhatsApp</h3>
          <h3>+93708760475</h3>
        </div>

        <div className={styles.contact_body__card} data-reveal>
          <Mail />
          <h3>Email</h3>
          <h3>rashidaymaq1994@gmail.com</h3>
        </div>

        <div className={styles.contact_body__card} data-reveal>
          <Store />
          <h3>Kabul</h3>
          <h3>Ansari Square, Kabul, Afghanistan.</h3>
        </div>
      </ScrollRevealContents>

      <ScrollRevealContents className={styles.contact_us__map}>
        <iframe
          src="https://maps.google.com/maps?q=Kabul%2C%20Afghanistan&t=&z=13&ie=UTF8&iwloc=&output=embed"
          width="100%"
          height="380"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          data-reveal
          title="Map of Kabul, Afghanistan"
        />
      </ScrollRevealContents>
    </aside>
  );
}
