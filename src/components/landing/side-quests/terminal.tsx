"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

import { ScentsThumb, type ThumbPick } from "./scents-thumb";

const CASE_HREF = "/side-quests/scents-by-biba";

type Line =
  | { kind: "cmd"; text: string }
  | { kind: "out"; body: ReactNode; cls?: string; gap?: boolean; opens?: boolean }
  | { kind: "prompt" };

/** The session, verbatim from side-quests-preview.html. "opens" boots the preview pane. */
const LINES: readonly Line[] = [
  { kind: "cmd", text: "ls" },
  {
    kind: "out",
    gap: true,
    body: (
      <>
        <a href={CASE_HREF}>scents-by-biba/</a>
        {"   "}
        <span className="sq-dim">next/</span>
      </>
    ),
  },
  { kind: "cmd", text: "cat scents-by-biba/about" },
  { kind: "out", body: "An Instagram-only perfume shop gets a website. Buyers describe a scent, then order on WhatsApp." },
  { kind: "out", gap: true, cls: "sq-dim", body: "545 posts read · 408 perfumes · 1 message per order" },
  { kind: "cmd", text: "open scents-by-biba" },
  { kind: "out", gap: true, cls: "sq-ok", opens: true, body: "✓ live at scentsbybiba.vercel.app" },
  { kind: "cmd", text: "open next" },
  { kind: "out", gap: true, cls: "sq-err", body: "error: still building. check back soon." },
  { kind: "prompt" },
];

/** ms per typed character; the CSS transition uses the same value. */
const CHAR_MS = 38;

/**
 * init: the server's finished frame (no-JS, reduced motion; CSS hides it pre-play when motion
 *       is allowed). idle: waiting to be 40% in view. playing: the session. done: final state.
 */
type Phase = "init" | "idle" | "playing" | "done";

const PS = <span className="sq-ps">~/side-quests $ </span>;

/**
 * Home side quests: a terminal session that runs the side quests folder, and a preview pane
 * that boots the Scents by Biba shop (the existing animated thumbnail) when the session
 * opens it. Plays once when the window is 40% in view; Skip jumps to the end, Replay runs it
 * again. Commands are typed by a CSS steps() width, so their full text is always in the DOM.
 */
export function SideQuestTerminal({ picks }: { picks: ThumbPick[] }) {
  const winRef = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  const played = useRef(false);
  const [phase, setPhase] = useState<Phase>("init");
  const [shown, setShown] = useState(0);
  const [openedNow, setOpenedNow] = useState(false);
  const [canPlay, setCanPlay] = useState(false);

  const clear = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  const finish = useCallback(() => {
    clear();
    played.current = true;
    setPhase("done");
  }, []);

  const play = useCallback(() => {
    clear();
    played.current = true;
    setOpenedNow(false);
    setShown(0);
    setPhase("playing");
    let at = 250;
    LINES.forEach((l, i) => {
      timers.current.push(
        window.setTimeout(() => {
          setShown(i + 1);
          if (l.kind === "out" && l.opens) setOpenedNow(true);
        }, at),
      );
      at += l.kind === "cmd" ? l.text.length * CHAR_MS + 260 : 220;
    });
    timers.current.push(window.setTimeout(() => setPhase("done"), at));
  }, []);

  useEffect(() => {
    const win = winRef.current;
    if (!win || matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      setPhase("done");
      return;
    }
    setCanPlay(true);
    setPhase("idle");
    const start = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting) && !played.current) {
          start.disconnect();
          play();
        }
      },
      { threshold: 0.4 },
    );
    // data-on lets the prompt's cursor blink only while the window is on screen
    const onScreen = new IntersectionObserver((es) => win.toggleAttribute("data-on", es.some((e) => e.isIntersecting)));
    start.observe(win);
    onScreen.observe(win);
    return () => {
      clear();
      start.disconnect();
      onScreen.disconnect();
    };
  }, [play]);

  const settled = phase === "init" || phase === "done";
  const opened = settled || openedNow;

  return (
    <div className="sq-win" ref={winRef} data-phase={phase} data-opened={opened ? "" : undefined}>
      <div className="sq-bar">
        <span className="sq-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="sq-ttl" aria-hidden="true">
          ayo — ~/side-quests
        </span>
        <span className="sq-skip-slot">
          {canPlay && (
            <button className="sq-skip" type="button" onClick={phase === "done" ? play : finish}>
              {phase === "done" ? "Replay" : "Skip"}
            </button>
          )}
        </span>
      </div>
      <div className="sq-panes">
        <div className="sq-term">
          {LINES.map((l, i) => {
            const on = settled || i < shown ? " on" : "";
            if (l.kind === "cmd")
              return (
                <div key={i} className={`sq-ln sq-cmd${on}`} style={{ "--n": l.text.length } as CSSProperties}>
                  {PS}
                  <span className="sq-tx">{l.text}</span>
                </div>
              );
            if (l.kind === "prompt")
              return (
                <div key={i} className={`sq-ln${on}`}>
                  {PS}
                  <span className="sq-term-cur" aria-hidden="true" />
                </div>
              );
            return (
              <div key={i} className={["sq-ln sq-out", l.gap && "sq-gap", l.cls, on.trim()].filter(Boolean).join(" ")}>
                {l.body}
              </div>
            );
          })}
        </div>
        <a className="sq-pane" href={CASE_HREF} aria-label="Scents by Biba case study">
          <span className="sq-tab" aria-hidden="true">
            <span>preview</span>
            <span>scentsbybiba.vercel.app</span>
          </span>
          <span className="sq-idle" aria-hidden="true">
            nothing open yet
          </span>
          <div className="sq-shop">
            <ScentsThumb picks={picks} wa={false} decorative active={opened && phase !== "init"} />
          </div>
        </a>
      </div>
    </div>
  );
}
