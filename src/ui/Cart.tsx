"use client";

import { ShoppingCart } from "lucide-react";
import styles from "@/src/ui/styles/cart.module.css";
import { useRouter } from "next/navigation";
import { useCart } from "@/src/app/(shop)/context/CartContext";

export default function Cart() {
  const router = useRouter();
  const { itemCount, requireAuthentication } = useCart();

  const handleCartClick = async () => {
    if (await requireAuthentication("/cart")) router.push("/cart");
  };

  return (
    <button
      type="button"
      onClick={handleCartClick}
      className={styles.cart}
      aria-label={`Shopping cart, ${itemCount} ${itemCount === 1 ? "item" : "items"}`}>
      <span className={styles.cart_icon}>
        <ShoppingCart />
      </span>

      {itemCount > 0 && (
        <span className={styles.cart_count} aria-live="polite">
          {itemCount > 99 ? "99+" : itemCount}
        </span>
      )}
    </button>
  );
}
