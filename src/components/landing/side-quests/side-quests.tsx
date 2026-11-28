import { ITEMS, type Perfume } from "@/components/side-quests/scents/catalogue";
import { cormorant, jost, jostExt } from "@/components/side-quests/scents/fonts";

import { ScentsThumb, type ThumbPick } from "./scents-thumb";

import "./side-quests.css";

/** The thumbnail's three perfumes, straight from the catalogue (the ones with photos). */
const PICKS: ThumbPick[] = ["ramz-silver-lattafa", "angham-lattafa", "khamrah-waha-lattafa"].map((s) => {
  const i = ITEMS.find((x) => x.s === s) as Perfume;
  if (!("photo" in i.art)) throw new Error(`${s} has no photo`);
  return { n: i.n, b: i.b, p: i.p, photo: i.art.photo };
});

/**
 * Side quests, between Selected work and What I do. Copy verbatim from
 * waande-side-quests-handoff/side-quests-section.html. The head uses the home page's own
 * .sec-head and labels (as Selected work does), and the section keeps the site's section
 * spacing; class names carry an sq- prefix because .thumb and .cursor are already taken.
 */
export function SideQuests() {
  return (
    <section id="side-quests" className={`sq ${cormorant.variable} ${jost.variable} ${jostExt.variable}`} aria-labelledby="sq-title">
      <div className="sec-head">
        <h2 className="label" id="sq-title">
          Side quests
        </h2>
        <span className="label">2026 –</span>
      </div>
      <p className="sq-intro">
        What I build off the clock: for friends, small shops and my own curiosity. Same standard as client work, smaller stakes.
      </p>

      <a className="sq-quest" href="/side-quests/scents-by-biba">
        <ScentsThumb picks={PICKS} />
        <div className="sq-body">
          <h3>
            Scents by Biba <span>2026</span>
          </h3>
          <div className="sq-status">
            <i aria-hidden="true" />
            Live · scentsbybiba.vercel.app
          </div>
          <p className="sq-hook">An Instagram-only perfume shop gets a website where buyers describe a scent and order on WhatsApp.</p>
          <p className="sq-facts">545 posts read · 408 perfumes · 1 message per order</p>
          <div className="sq-foot">
            <span>Design + build · E-commerce</span>
            <span className="sq-arrow" aria-hidden="true">
              →
            </span>
          </div>
        </div>
      </a>
      <p className="sq-more">
        01 / 01 · the next one is in progress<span className="sq-cursor" aria-hidden="true" />
      </p>
    </section>
  );
}
