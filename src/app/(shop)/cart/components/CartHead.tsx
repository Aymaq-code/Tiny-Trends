"use client";

import styles from "../styles/cart-right-side.module.css";
import { useCart } from "../../context/CartContext";

export default function CartHead() {
  const { itemCount } = useCart();
  return (
    <div className={styles.cartHead}>
      <div className={styles.cartHead_titles}>
        <h1>Your Cart</h1>
        <p>
          <span>{itemCount}</span> {itemCount === 1 ? "item" : "items"} in your bag
        </p>
      </div>

      {/* Table Heading */}
      <div className={styles.table_heading}>
        <h4>Product</h4>

        <h4>Price</h4>

        <h4>Quantity</h4>

        <h4>Total</h4>
      </div>
    </div>
  );
}
