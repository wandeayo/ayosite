import { ITEMS, type Perfume } from "@/components/side-quests/scents/catalogue";
import { cormorant, jost, jostExt } from "@/components/side-quests/scents/fonts";

import { type ThumbPick } from "./scents-thumb";
import { SideQuestTerminal } from "./terminal";

import "./side-quests.css";

/** The thumbnail's three perfumes, straight from the catalogue (the ones with photos). */
export const SCENTS_PICKS: ThumbPick[] = ["ramz-silver-lattafa", "angham-lattafa", "khamrah-waha-lattafa"].map((s) => {
  const i = ITEMS.find((x) => x.s === s) as Perfume;
  if (!("photo" in i.art)) throw new Error(`${s} has no photo`);
  return { n: i.n, b: i.b, p: i.p, photo: i.art.photo };
});

/** Biba's typefaces, for any wrapper that holds Scents tiles. */
export const SCENTS_FONTS = `${cormorant.variable} ${jost.variable} ${jostExt.variable}`;

/**
 * Side quests on the home page, after Kind words and just before Contact (Ayo, 2026-11-30).
 * A terminal that runs the side quests folder next to a preview pane that boots the shop,
 * after ~/Downloads/side-quests-preview.html (2026-12-02). The pane shows the existing
 * animated Scents thumbnail with its real product photos instead of the preview's drawn bottles.
 */
export function SideQuests() {
  return (
    <section id="side-quests" className={`sq ${SCENTS_FONTS}`} aria-labelledby="sq-title">
      <div className="sec-head">
        <h2 className="label" id="sq-title">
          Side quests
        </h2>
      </div>
      <p className="sq-intro">
        What I build off the clock: for friends, small shops and my own curiosity. Same standard as client work, smaller stakes.
      </p>

      <SideQuestTerminal picks={SCENTS_PICKS} />
      {/* Without JS nothing plays: show the finished session (motion-allowed CSS hides it pre-play). */}
      <noscript
        dangerouslySetInnerHTML={{
          __html:
            "<style>.sq-win[data-phase=init] .sq-ln{opacity:1!important}.sq-win[data-phase=init] .sq-shop{opacity:1!important;transform:none!important}.sq-win[data-phase=init] .sq-idle{opacity:0!important}</style>",
        }}
      />

      <div className="sq-line mono">
        <span>01 live · 02 in progress</span>
        <a className="sq-all" href="/side-quests">
          See all side quests <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
