"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type ScrollRevealProps = {
  children: ReactNode;
  stagger?: number;
  duration?: number;
  y?: number;
  start?: string;
  className?: string;
};

export default function ScrollRevealContents({
  children,
  stagger = 0.18,
  duration = 0.7,
  y = 35,
  start = "top 86%",
  className,
}: ScrollRevealProps) {
  const revealRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const element = revealRef.current;

      if (
        !element ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }

      const items = element.querySelectorAll("[data-reveal]");

      if (!items.length) return;

      gsap.fromTo(
        items,
        {
          autoAlpha: 0,
          y,
        },
        {
          autoAlpha: 1,
          y: 0,
          duration,
          stagger,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start,
            once: true,
          },
        },
      );
    },
    {
      scope: revealRef,
      dependencies: [stagger, duration, y, start],
      revertOnUpdate: true,
    },
  );

  return (
    <div ref={revealRef} className={className}>
      {children}
    </div>
  );
}
