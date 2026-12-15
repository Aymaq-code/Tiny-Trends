import LiveFlowers from "./LiveFlowers";
import LeftSide from "./LeftSide";
import RightSide from "./RightSide";
import styles from "./styles/hero.module.css";

export default function Hero() {
  return (
    <div className={styles.hero} aria-label="Welcome">
      <LiveFlowers />
      <LeftSide />
      <RightSide />
    </div>
  );
}
