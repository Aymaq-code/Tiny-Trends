import LeftSide from "./LeftSide";
import RightSide from "./RightSide";
import styles from "../styles/page.module.css";

export default function Body() {
  return (
    <div className={styles.contact_us__body}>
      <LeftSide />
      <RightSide />
    </div>
  );
}
