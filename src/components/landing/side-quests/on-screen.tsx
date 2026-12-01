"use client";

import { createElement, useEffect, useRef, type ComponentProps } from "react";

type Props = ({ as: "a" } & ComponentProps<"a">) | ({ as?: "div" } & ComponentProps<"div">);

/**
 * An <a> or <div> that carries `data-on` while it is on screen. side-quests.css only lets
 * the blinking cursors run under [data-on], so nothing animates off screen. Reduced motion
 * is handled by home.css, which stops every animation.
 */
export function OnScreen({ as = "div", ...props }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((es) => el.toggleAttribute("data-on", es.some((e) => e.isIntersecting)));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return createElement(as, { ...props, ref });
}
