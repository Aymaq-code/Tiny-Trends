import type { Metadata } from "next";
import Body from "./components/Body";
import Head from "./components/Head";
import styles from "./styles/page.module.css";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact TinyTrends for help with an order, product questions, sizing, or other shopping support.",
};

export default function ContactUs() {
  return (
    <section className={styles.contact_us}>
      <Head />
      <Body />
    </section>
  );
}
