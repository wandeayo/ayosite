"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** A run of code and its colour: k keyword (--accent), s string (--ok), g tag (--sq-err), c comment (--faint). */
type Seg = readonly ["" | "k" | "s" | "g" | "c", string];
type Doc = readonly (readonly Seg[])[];

/** Verbatim from side-quests-preview.html (2026-12-02). */
const MAIN: Doc = [
  [["c", "// side quest 02 · in progress"]],
  [],
  [["k", "export default function "], ["", "Next() {"]],
  [["", "  "], ["k", "return"], ["", " ("]],
  [["", "    <"], ["g", "Page"], ["", ">"]],
  [["", "      <"], ["g", "Hero"], ["", " title="], ["s", "\"…\""], ["", " />"]],
  [["", "      "], ["c", "{/* designing this bit now */}"]],
];
/** The last line it tries instead, before going back. */
const ALT: Doc = [...MAIN.slice(0, -1), [["", "      <"], ["g", "Demo"], ["", " live />"]]];

const lineLen = (l: readonly Seg[]) => l.reduce((n, [, t]) => n + t.length, 0);
/** Characters in a doc, counting the newlines between lines. */
const docLen = (d: Doc) => d.reduce((n, l) => n + lineLen(l) + 1, 0) - 1;
/** Where the last line starts: the loop never deletes past it. */
const floorOf = (d: Doc) => docLen(d) - lineLen(d[d.length - 1]);

/** The first k characters of a doc, coloured, and how many lines they reach. */
function slice(doc: Doc, k: number): { code: ReactNode[]; rows: number } {
  const code: ReactNode[] = [];
  let left = k;
  let rows = 0;
  for (const line of doc) {
    if (left < 0) break;
    rows++;
    for (const [c, t] of line) {
      const part = t.slice(0, Math.max(0, left));
      left -= t.length;
      if (part) code.push(c ? <span key={code.length} className={`sq-${c}`}>{part}</span> : part);
      if (left < 0) break;
    }
    if (left >= 0) {
      left -= 1;
      if (left >= 0) code.push("\n");
    }
  }
  return { code, rows: Math.max(rows, 1) };
}

/**
 * Side quest 02's tile on /side-quests: a code editor mid-build. While in view it types the
 * last line, holds, deletes it and types the alternate line, back and forth. Off screen, in a
 * hidden tab and under reduced motion it shows the full code, which is also the server's frame.
 * `data-on` (while in view) lets the cursor and status dot blink.
 */
export function CodeEditorTile() {
  const ref = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<{ alt: boolean; k: number }>({ alt: false, k: docLen(MAIN) });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timer: number | undefined;
    let inView = false;

    const stop = () => {
      clearTimeout(timer);
      timer = undefined;
      setView({ alt: false, k: docLen(MAIN) });
    };
    const start = () => {
      let alt = false;
      let k = floorOf(MAIN);
      let phase: "type" | "delete" = "type";
      const tick = () => {
        const doc = alt ? ALT : MAIN;
        if (phase === "type") {
          if (k < docLen(doc)) {
            k++;
            timer = window.setTimeout(tick, 28 + Math.random() * 50);
          } else {
            phase = "delete";
            timer = window.setTimeout(tick, 2600);
            return;
          }
        } else if (k > floorOf(doc)) {
          k--;
          timer = window.setTimeout(tick, 18);
        } else {
          alt = !alt;
          phase = "type";
          timer = window.setTimeout(tick, 500);
        }
        setView({ alt, k });
      };
      tick();
    };

    const sync = () => {
      const play = inView && !document.hidden;
      el.toggleAttribute("data-on", play);
      if (still) return;
      if (play && timer === undefined) start();
      else if (!play && timer !== undefined) stop();
    };
    const io = new IntersectionObserver(
      (es) => {
        inView = es.some((e) => e.isIntersecting);
        sync();
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      clearTimeout(timer);
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  const { code, rows } = slice(view.alt ? ALT : MAIN, view.k);

  return (
    <div className="sq-tile sq-ed" ref={ref} role="img" aria-label="A code editor with side quest 02 being written">
      <div className="sq-ed-tabs" aria-hidden="true">
        <b>next/page.tsx</b>
        <span>styles.css</span>
      </div>
      <div className="sq-ed-body" aria-hidden="true">
        <div className="sq-ed-num">{Array.from({ length: rows }, (_, i) => i + 1).join("\n")}</div>
        <pre className="sq-ed-code">
          {code}
          <span className="sq-ed-cur" />
        </pre>
      </div>
      <div className="sq-ed-st" aria-hidden="true">
        <span>
          <i className="sq-ed-dot" />
          building
        </span>
        <span>main · unsaved</span>
      </div>
    </div>
  );
}
