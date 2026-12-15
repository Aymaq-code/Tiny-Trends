import SectionHead from "@/src/components/SectionHead";
import styles from "../styles/page.module.css";
import Button from "@/src/ui/Button";
import ScrollRevealContents from "@/src/app/components/ScrollRevealContents";

export default function RightSide() {
  return (
    <div className={styles.contact_body__right}>
      <SectionHead
        eyebrow="lorem lorem lorem"
        title1="lorem lorem"
        title2="lorem"
        text="lorem lorem lorem lorem lorem lrem relm afds"
      />

      <ScrollRevealContents stagger={0.1} duration={0.6} y={16}>
        <form>
          <div className={styles.contact_form__group} data-reveal>
            <label htmlFor="name">Name</label>
            <input id="name" type="text" placeholder="your name?" />
          </div>

          <div className={styles.contact_form__group} data-reveal>
            <label htmlFor="email">Email</label>
            <input id="email" type="email" placeholder="your email?" />
          </div>

          <div className={styles.contact_form__group} data-reveal>
            <label htmlFor="subject">Subject</label>
            <input id="subject" type="text" placeholder="query type?" />
          </div>

          <div className={styles.contact_form__group} data-reveal>
            <label htmlFor="query">Message</label>
            <textarea
              id="query"
              name="query"
              placeholder="what is your query?"
            />
          </div>

          <div data-reveal>
            <Button>Send</Button>
          </div>
        </form>
      </ScrollRevealContents>
    </div>
  );
}
