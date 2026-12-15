import SectionHead from "@/src/components/SectionHead";
import { LinkButton } from "@/src/ui/LinkButton";
import NewArrivalsProducts from "./NewArrivalsProducts";

import styles from "./styles/new-arrivals.module.css";

export default function NewArrivals() {
  return (
    <section className={styles.new_arrivals} id="shop">
      <header className={styles.new_arrivals_head}>
        <SectionHead
          eyebrow="Fresh from the playroom"
          title1="Little"
          title2="Favorites"
          text="The pieces they`ll reach for on repeat."
        />
        <LinkButton href="/shop">
          Explore the collection <span aria-hidden="true">↗</span>
        </LinkButton>
      </header>

      <NewArrivalsProducts />
    </section>
  );
}
