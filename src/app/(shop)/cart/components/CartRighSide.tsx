"use client";

import CartHead from "./CartHead";
import CartCard from "./CartCard";
import CartFooter from "./CartFooter";
import Link from "next/link";
import { useCart } from "../../context/CartContext";

import styles from "../styles/cart-right-side.module.css";

export default function CartRightSide() {
  const { items } = useCart();
  return (
    <div className={styles.cartRightSide}>
      <CartHead />
      {items.length > 0 ? (
        <>
          <CartCard />
          <CartFooter />
        </>
      ) : (
        <div className={styles.emptyCart}>
          <p>Your cart is empty.</p>
          <Link href="/shop">Explore the collection</Link>
        </div>
      )}
    </div>
  );
}
