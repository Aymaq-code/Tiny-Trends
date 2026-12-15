import type { Metadata } from "next";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Story from "./components/Story";
import Values from "./components/Values";
import styles from "./styles/page.module.css";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about TinyTrends, our approach to comfortable children’s clothing, and the little details behind our collections.",
};

export default function AboutPage() {
  return (
    <section className={styles.about}>
      <Hero />
      <Stats />
      <Story />
      <Values />
    </section>
  );
}
