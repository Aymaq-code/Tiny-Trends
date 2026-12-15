import { useEffect } from "react";
import type { RefObject } from "react";

type UseCategoryAnimationProps = {
  scopeRef: RefObject<HTMLElement | null>;
  trackClass: string;
  groupClass: string;
  iconClass: string;
};

export function useCategoryAnimation({
  scopeRef,
  trackClass,
  groupClass,
  iconClass,
}: UseCategoryAnimationProps) {
  useEffect(() => {
    const container = scopeRef.current;
    if (!container) return;

    const track = container.querySelector<HTMLElement>(`.${trackClass}`);

    const group = container.querySelector<HTMLElement>(`.${groupClass}`);

    const arrows = container.querySelectorAll<SVGElement>(`.${iconClass} svg`);

    if (!track || !group) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (reducedMotion.matches) return;

    let position = 0;
    let direction = -1;

    let currentSpeed = 0.6;
    let targetSpeed = 0.6;

    let groupWidth = group.getBoundingClientRect().width;
    let animationFrame = 0;
    let lastTime = 0;

    const measure = () => {
      groupWidth = group.getBoundingClientRect().width;
    };

    const onWheel = (e: WheelEvent) => {
      if (!e.deltaY) return;

      direction = e.deltaY > 0 ? -1 : 1;

      targetSpeed = Math.min(Math.max(Math.abs(e.deltaY) * 0.025, 0.6), 3);

      arrows.forEach((arrow) => {
        arrow.style.transform =
          direction === -1 ? "rotate(180deg)" : "rotate(0deg)";
      });
    };

    const animate = (time: number) => {
      if (lastTime) {
        const delta = Math.min(time - lastTime, 32);

        currentSpeed += (targetSpeed - currentSpeed) * 0.06;

        position += (currentSpeed * delta * direction) / 16.67;

        if (position <= -groupWidth) {
          position += groupWidth;
        }

        if (position >= 0) {
          position -= groupWidth;
        }

        track.style.transform = `translate3d(${position}px, 0, 0)`;
      }

      lastTime = time;
      animationFrame = requestAnimationFrame(animate);
    };

    measure();

    animationFrame = requestAnimationFrame(animate);

    window.addEventListener("wheel", onWheel, {
      passive: true,
    });

    window.addEventListener("resize", measure);

    return () => {
      cancelAnimationFrame(animationFrame);

      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("resize", measure);
    };
  }, [scopeRef, trackClass, groupClass, iconClass]);
}
