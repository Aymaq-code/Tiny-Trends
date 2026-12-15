"use client";

import { useRef } from "react";
import SectionHead from "@/src/components/SectionHead";
import ClientSayComments from "./ClientSayComments";
import styles from "./styles/client-says.module.css";
import { useCommentAnimation } from "../hooks/useCommentAnimation";

export default function ClientSays() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLUListElement | null>(null);

  useCommentAnimation({
    sectionRef,
    viewportRef,
    trackRef,
  });

  return (
    <section ref={sectionRef} className={styles.client_say}>
      <div className={styles.client_say__content}>
        <SectionHead
          eyebrow="Testimonial"
          title1="What Client"
          title2="Say"
          text="Little styles, big personalities. Find something they'll love."
        />

        <ClientSayComments viewportRef={viewportRef} trackRef={trackRef} />
      </div>
    </section>
  );
}
