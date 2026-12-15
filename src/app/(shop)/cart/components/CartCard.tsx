"use client";

import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "../../context/CartContext";
import styles from "../styles/cart-card.module.css";

export default function CartCard() {
  const { items, increaseQty, decreaseQty, removeFromCart } = useCart();

  return (
    <ul className={styles.list}>
      {items.map((item) => (
        <li key={item.id} className={styles.item}>
          <div className={styles.product}>
            <div className={styles.image}>
              <Image
                src={item.image || "/no-image.png"}
                alt={item.name}
                fill
                sizes="80px"
              />
            </div>
            <div className={styles.productInfo}>
              <h3>{item.name}</h3>
              <p>{item.shortDescription}</p>
              <button
                className={styles.removeMobile}
                type="button"
                onClick={() => removeFromCart(item.id)}>
                <Trash2 size={15} /> Remove
              </button>
            </div>
          </div>

          <div className={styles.price}>
            <span>${item.price.toFixed(2)}</span>
            {item.discount ? <del>${item.cost.toFixed(2)}</del> : null}
          </div>

          <div className={styles.quantity}>
            <button
              type="button"
              onClick={() => decreaseQty(item.id)}
              aria-label={`Decrease ${item.name} quantity`}>
              <Minus size={14} />
            </button>
            <span aria-live="polite">{item.quantity}</span>
            <button
              type="button"
              onClick={() => increaseQty(item.id)}
              aria-label={`Increase ${item.name} quantity`}>
              <Plus size={14} />
            </button>
          </div>

          <strong className={styles.total}>
            ${(item.price * item.quantity).toFixed(2)}
          </strong>
          <button
            className={styles.remove}
            type="button"
            onClick={() => removeFromCart(item.id)}
            aria-label={`Remove ${item.name} from cart`}>
            <Trash2 size={17} />
          </button>
        </li>
      ))}
    </ul>
  );
}
