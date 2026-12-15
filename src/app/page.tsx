import type { Metadata } from "next";
import Hero from "./components/Hero";
import Sponsors from "./components/Sponsors";
import NextSeason from "./components/NextSeason";
import NewArrivals from "./components/NewArrivals";
import ProductsCategory from "./components/ProductsCategory";
import ClientSays from "./components/ClientSays";
import ScrollReveal from "./components/ScrollReveal";
import styles from "@/src/app/styles/page.module.css";

export const metadata: Metadata = {
  title: "Kids’ Clothing & Shoes",
  description:
    "Discover comfortable kids’ and baby clothing, shoes, and thoughtful styles for everyday wear and special occasions at TinyTrends.",
};

export default function HomePage() {
  return (
    <section className={styles.home}>
      <Hero />

      <ScrollReveal>
        <Sponsors />
      </ScrollReveal>

      <ScrollReveal>
        <NextSeason />
      </ScrollReveal>

      <ScrollReveal>
        <NewArrivals />
      </ScrollReveal>

      <ProductsCategory />

      <ClientSays />
    </section>
  );
}
