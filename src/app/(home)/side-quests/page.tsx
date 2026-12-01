import type { Metadata } from "next";
import { Fragment } from "react";

import { ContactSection, SiteFooter, SiteHeader } from "@/components/landing/chrome";
import { DEFAULT_OG_IMAGE, DEFAULT_TWITTER_IMAGE, LANDING, PERSON_ID, WEBSITE_ID } from "@/components/landing/content";
import { FloatingNav } from "@/components/landing/floating-nav";
import { JsonLd } from "@/components/landing/json-ld";
import { OnScreen } from "@/components/landing/side-quests/on-screen";
import { ScentsThumb } from "@/components/landing/side-quests/scents-thumb";
import { NextTile, SCENTS_FONTS, SCENTS_PICKS } from "@/components/landing/side-quests/side-quests";

import "@/components/case/case.css";

/*
 * Side quests index, after the "/side-quests page" view of ~/Downloads/side-quests-preview.html
 * (2026-12-01). It uses the case study shell (header, .cs-hero back link and H1, contact,
 * footer, pill); the entry styles live in side-quests.css. Social cards use the site's
 * default image, listed again because a page that sets openGraph replaces the inherited one.
 */

const PATH = "/side-quests";
const TITLE = "Side quests · Ayowande Olubo";
const DESCRIPTION =
  "What Ayowande Olubo designs and builds off the clock, for friends, small shops and his own curiosity. Same standard as client work, smaller stakes.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    type: "website",
    url: PATH,
    siteName: LANDING.name,
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_GB",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [DEFAULT_TWITTER_IMAGE] },
};

const SCENTS_HREF = "/side-quests/scents-by-biba";

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${LANDING.url}${PATH}#page`,
  url: `${LANDING.url}${PATH}`,
  name: "Side quests",
  description: DESCRIPTION,
  inLanguage: "en-GB",
  author: { "@type": "Person", "@id": PERSON_ID },
  isPartOf: { "@id": WEBSITE_ID },
  hasPart: [{ "@type": "CreativeWork", "@id": `${LANDING.url}${SCENTS_HREF}#case`, name: "Scents by Biba" }],
};

const SCENTS_ROWS: ReadonlyArray<readonly [string, string]> = [
  ["Read", "545 Instagram posts"],
  ["Built", "A 408-perfume catalogue you search by describing a scent"],
  ["Order", "One WhatsApp message, bag included"],
];

export default function SideQuestsPage() {
  return (
    <div className={`wrap ${SCENTS_FONTS}`}>
      <JsonLd data={JSON_LD} />
      <SiteHeader />
      {/* header and footer stay outside main, as the banner and contentinfo landmarks */}
      <main>
        <div className="cs-hero">
          <a className="cs-back mono" href="/#side-quests">
            ← Home
          </a>
          <h1>Side quests</h1>
          <p className="cs-lede">
            What I build off the clock: for friends, small shops and my own curiosity. I design each one and ship it in
            code. Same standard as client work, smaller stakes.
          </p>
        </div>

        <div className="sq-list">
          <article className="sq-q" aria-labelledby="sq-scents">
            <a className="sq-q-link" href={SCENTS_HREF} aria-label="Scents by Biba case study">
              <ScentsThumb picks={SCENTS_PICKS} decorative />
            </a>
            <div>
              <p className="label">01</p>
              <h2 id="sq-scents">Scents by Biba</h2>
              <p className="sq-q-hook">
                An Instagram-only perfume shop gets a website where buyers describe a scent and order on WhatsApp.
              </p>
              <dl className="sq-rows">
                {SCENTS_ROWS.map(([dt, dd]) => (
                  <Fragment key={dt}>
                    <dt>{dt}</dt>
                    <dd>{dd}</dd>
                  </Fragment>
                ))}
              </dl>
              <div className="sq-q-meta mono">
                <span>Design + build · E-commerce</span>
                <a href={SCENTS_HREF}>
                  Case study <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </article>

          <article className="sq-q sq-q-next" aria-labelledby="sq-next">
            <OnScreen>
              <NextTile />
            </OnScreen>
            <div>
              <p className="label">02</p>
              <h2 id="sq-next">The next one is in progress</h2>
              <p className="sq-q-hook">It lands here when it ships.</p>
            </div>
          </article>
        </div>

        <ContactSection />
      </main>
      <SiteFooter />
      <FloatingNav variant="page" />
    </div>
  );
}
