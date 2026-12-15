import { looks } from "@/public/contents/contents";
import RunwayLookbook from "./components/RunwayLookbook";
import "./styles/runwayLookBook.css";
import styles from "./styles/page.module.css";
import NewArrivals from "../../components/NewArrivals";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "New Arrivals",
  description:
    "Explore the latest TinyTrends arrivals: fresh kids’ and baby clothing and shoes in comfortable styles for the season.",
};

export default function NewArrivalsPage() {
  return (
    <section className={styles.new_arrivals}>
      <RunwayLookbook firstNumber={1} loop={false} looks={looks} />
      <NewArrivals />
    </section>
  );
}
