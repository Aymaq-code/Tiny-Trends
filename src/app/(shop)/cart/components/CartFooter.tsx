"use client";

import Link from "next/link";

import styles from "../styles/cart-right-side.module.css";
import { useCart } from "../../context/CartContext";

export default function CartFooter() {
  const { clearCart, items } = useCart();
  return (
    <footer className={styles.cartFooter}>
      <Link href="/shop">Continue shopping</Link>
      <button type="button" onClick={clearCart} disabled={items.length === 0}>
        Clear cart
      </button>
    </footer>
  );
}
