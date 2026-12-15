"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { UseCommentAnimationProps } from "@/src/types/types";

gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function useCommentAnimation({
  sectionRef,
  viewportRef,
  trackRef,
}: UseCommentAnimationProps) {
  useGSAP(
    () => {
      const section = sectionRef.current;
      const viewport = viewportRef.current;
      const track = trackRef.current;

      if (!section || !viewport || !track || prefersReducedMotion()) {
        return;
      }

      const getDistance = () =>
        Math.max(0, track.scrollWidth - viewport.clientWidth);

      const animation = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",

        scrollTrigger: {
          trigger: section,

          start: "top top",

          end: () => `+=${getDistance()}`,

          pin: true,
          pinSpacing: true,
          scrub: 1,

          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      // Recalculate when the layout changes.
      const resizeObserver = new ResizeObserver(() => {
        ScrollTrigger.refresh();
      });

      resizeObserver.observe(viewport);
      resizeObserver.observe(track);

      return () => {
        resizeObserver.disconnect();
        animation.scrollTrigger?.kill();
        animation.kill();
      };
    },
    {
      scope: sectionRef,
      dependencies: [sectionRef, viewportRef, trackRef],
      revertOnUpdate: true,
    },
  );
}
