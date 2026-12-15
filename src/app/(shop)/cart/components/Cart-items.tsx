import CartLeftSide from "./CartLeftSide";
import styles from "../styles/page.module.css";
import CartRightSide from "./CartRighSide";

export default function CartItems() {
  return (
    <div className={styles.cart_items}>
      <CartRightSide />
      <CartLeftSide />
    </div>
  );
}
