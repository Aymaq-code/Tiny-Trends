"use client";

import { useRef } from "react";
import { announcements } from "@/public/contents/contents";
import { MoveRight } from "lucide-react";

import styles from "./styles/category-footer.module.css";
import marquee from "./styles/category-marquee.module.css";

import { useCategoryAnimation } from "../hooks/useCategoryAnimation";

export default function CategoryFooter() {
  const scopeRef = useRef<HTMLElement>(null);

  useCategoryAnimation({
    scopeRef,
    trackClass: marquee.category_marquee_track,
    groupClass: marquee.category_marquee_group,
    iconClass: marquee.category_marquee_icon,
  });

  return (
    <footer ref={scopeRef} className={styles.categoryShop_footer}>
      <div className={marquee.category_marquee}>
        <div className={marquee.category_marquee_track}>
          {[0, 1].map((group) => (
            <div className={marquee.category_marquee_group} key={group}>
              {announcements.map((announcement, index) => (
                <div className={styles.category_marquee_item} key={index}>
                  <h3>{announcement}</h3>

                  <div className={marquee.category_marquee_icon}>
                    <MoveRight />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
