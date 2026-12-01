import { naira, Photo } from "@/components/side-quests/scents/art";
import { ITEMS, type Perfume } from "@/components/side-quests/scents/catalogue";
import { cormorant, jost, jostExt } from "@/components/side-quests/scents/fonts";

import { OnScreen } from "./on-screen";
import { ScentsThumb, type ThumbPick } from "./scents-thumb";

import "./side-quests.css";

/** The thumbnail's three perfumes, straight from the catalogue (the ones with photos). */
export const SCENTS_PICKS: ThumbPick[] = ["ramz-silver-lattafa", "angham-lattafa", "khamrah-waha-lattafa"].map((s) => {
  const i = ITEMS.find((x) => x.s === s) as Perfume;
  if (!("photo" in i.art)) throw new Error(`${s} has no photo`);
  return { n: i.n, b: i.b, p: i.p, photo: i.art.photo };
});

/** Biba's typefaces, for any wrapper that holds Scents tiles. */
export const SCENTS_FONTS = `${cormorant.variable} ${jost.variable} ${jostExt.variable}`;

/** The empty frame waiting for the next side quest. */
export function NextTile({ className }: { className?: string }) {
  return (
    <div className={className ? `sq-tile sq-next ${className}` : "sq-tile sq-next"} aria-hidden="true">
      <span className="sq-next-n">02</span>
      <span className="sq-next-s">
        in progress
        <i className="sq-cursor" />
      </span>
    </div>
  );
}

/**
 * Side quests on the home page, after Kind words and just before Contact (Ayo, 2026-11-30).
 * A contact sheet of Scents by Biba moments plus the empty "02" frame, after
 * ~/Downloads/side-quests-preview.html (2026-12-01). The whole sheet is one link to
 * /side-quests. Tile A is the existing animated thumbnail (without its WhatsApp bubble,
 * which gets tile C), and tile B uses the real product photo instead of the preview's
 * drawn bottles. The tiles are decorative: the link's label says what is there.
 */
export function SideQuests() {
  const [ramz, , khamrah] = SCENTS_PICKS;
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

      <OnScreen
        as="a"
        className="sq-sheet"
        href="/side-quests"
        aria-label="See all side quests. Currently: Scents by Biba, with the next one in progress"
      >
        <ScentsThumb picks={SCENTS_PICKS} wa={false} decorative className="sq-tile sq-tile-a" />
        <div className="sq-tile sq-tile-b" aria-hidden="true">
          <Photo img={khamrah.photo} />
          <div>
            <div className="sq-b-name">{khamrah.n}</div>
            <div className="sq-b-price">{naira(khamrah.p)}</div>
            <span className="sq-b-add">Add to bag</span>
          </div>
        </div>
        <div className="sq-tile sq-tile-c" aria-hidden="true">
          <div className="sq-bub">
            <b>You</b>
            Hi Biba, I’d like to order {ramz.n}: {naira(ramz.p)}
            <span className="sq-tick">✓✓</span>
          </div>
        </div>
        <div className="sq-tile sq-tile-d" aria-hidden="true">
          <div className="sq-t-word">
            SCENTS<small>by Biba</small>
          </div>
        </div>
        <NextTile />
      </OnScreen>

      <div className="sq-line mono">
        <span>01 live · 02 in progress</span>
        <a className="sq-all" href="/side-quests">
          See all side quests <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
