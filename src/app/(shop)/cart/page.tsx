import type { Metadata } from "next";
import styles from "./styles/page.module.css";
import CartItems from "./components/Cart-items";

export const metadata: Metadata = {
  title: "Your Cart",
  description: "Review the items in your TinyTrends shopping cart.",
  robots: { index: false, follow: false },
};

export default function CartPage() {
  return (
    <section className={styles.cartPage}>
      <CartItems />
    </section>
  );
}
