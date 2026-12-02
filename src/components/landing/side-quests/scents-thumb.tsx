"use client";

import { useEffect, useRef, useState } from "react";

import { BagIcon, naira, Photo, TickIcon } from "@/components/side-quests/scents/art";
import type { ImgSrc } from "@/components/side-quests/scents/catalogue";

export interface ThumbPick {
  n: string;
  /** Brand, empty while Biba confirms it. */
  b: string;
  p: number;
  photo: ImgSrc;
}

const PHRASE = "sweet, under 30k";

/** 0: nothing yet · 1: results · 2: first perfume added · 3: the WhatsApp order arrives */
type Stage = 0 | 1 | 2 | 3;

/**
 * The whole product in eight seconds: type "sweet, under 30k", three picks rise, the first
 * goes in the bag, the order lands on WhatsApp. Port of the handoff's loop, with the home
 * thumbnails' manners (players.ts): it only runs while on screen and the tab is visible,
 * restarting from the top each time. The server renders the finished frame, which is also
 * what reduced motion and no-JS visitors see. While it is on screen it carries `data-on`,
 * which lets the caret blink (side-quests.css pauses it otherwise).
 *
 * `wa={false}` leaves out the WhatsApp bubble. `decorative` hides it from assistive tech, for
 * when the link around it is the label. `active={false}` holds the loop (and the finished
 * frame) until the home terminal "opens" the shop.
 */
export function ScentsThumb({
  picks,
  wa = true,
  decorative = false,
  active = true,
  className,
}: {
  picks: ThumbPick[];
  wa?: boolean;
  active?: boolean;
  decorative?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [text, setText] = useState(PHRASE);
  const [stage, setStage] = useState<Stage>(3);

  useEffect(() => {
    const el = ref.current;
    if (!el || !active || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let run = 0; // bumping it cancels the loop in flight
    let inView = false;
    const wait = (ms: number, id: number) =>
      new Promise<boolean>((r) => setTimeout(() => r(id === run), ms));

    async function loop(id: number) {
      while (id === run) {
        setStage(0);
        setText("");
        if (!(await wait(700, id))) return;
        for (let i = 1; i <= PHRASE.length; i++) {
          setText(PHRASE.slice(0, i));
          if (!(await wait(55 + Math.random() * 40, id))) return;
        }
        if (!(await wait(350, id))) return;
        setStage(1);
        if (!(await wait(1300, id))) return;
        setStage(2);
        if (!(await wait(900, id))) return;
        setStage(3);
        if (!(await wait(3200, id))) return;
      }
    }

    const sync = () => {
      const play = inView && !document.hidden;
      el.toggleAttribute("data-on", play);
      run++;
      if (play) loop(run);
    };
    const io = new IntersectionObserver((es) => {
      inView = es.some((e) => e.isIntersecting);
      sync();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      run++;
      io.disconnect();
      el.removeAttribute("data-on");
      document.removeEventListener("visibilitychange", sync);
    };
  }, [active]);

  const cls = ["sq-thumb", className, stage >= 1 && "s-results", stage >= 2 && "s-added", stage >= 3 && "s-wa"].filter(Boolean).join(" ");
  const first = picks[0];

  return (
    <div
      className={cls}
      ref={ref}
      {...(decorative
        ? { "aria-hidden": true }
        : {
            role: "img",
            "aria-label": "Scents by Biba: a buyer describes a scent, adds a perfume to the bag, and the order arrives on WhatsApp, animated",
          })}
    >
      <div className="sq-t-bar">
        <span />
        <div className="sq-t-word">
          SCENTS<small>by Biba</small>
        </div>
        <div className="sq-t-bag">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 8h14l-1.2 12H6.2L5 8Z" />
            <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
          </svg>
          <b>1</b>
        </div>
      </div>
      <div className="sq-t-ask">Describe the scent you’re looking for</div>
      <div className="sq-t-input">
        <span>{text}</span>
        <span className="sq-caret" />
      </div>
      <div className="sq-t-grid">
        {picks.map((i, k) => (
          <div className="sq-t-tile" key={i.n}>
            <div className="sq-t-art">
              <Photo img={i.photo} />
              <span className={k === 0 && stage >= 2 ? "sq-t-q on" : "sq-t-q"}>{k === 0 && stage >= 2 ? <TickIcon /> : <BagIcon />}</span>
            </div>
            <div className="sq-t-name">{i.n}</div>
            <div className="sq-t-price">{naira(i.p)}</div>
          </div>
        ))}
      </div>
      {wa && (
      <div className="sq-t-wa">
        <div className="sq-who">
          Scents by Biba <span>· WhatsApp</span>
        </div>
        Hi Biba, I’d like to order these from your website:
        <br />
        1. {first.n}
        {first.b && ` by ${first.b}`}: {naira(first.p)}
        <br />
        (I searched for “{PHRASE}”.) <span className="sq-tick">✓✓</span>
      </div>
      )}
    </div>
  );
}
