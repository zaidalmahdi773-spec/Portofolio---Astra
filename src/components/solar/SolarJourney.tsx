"use client";

import { useEffect } from "react";
import "./solar.css";

declare global {
  interface Window {
    THREE?: unknown;
    __SOLAR_LANG?: string;
    __NEXT_UI?: unknown;
  }
}

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.body.appendChild(script);
  });
}

let solarPromise: Promise<void> | null = null;

function loadSolarEngine(): Promise<void> {
  if (window.__NEXT_UI) return Promise.resolve();
  if (solarPromise) return solarPromise;

  solarPromise = (async () => {
    if (!window.THREE) {
      try {
        await loadScript(
          "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js",
        );
      } catch (err) {
        // The engine still boots the UI and shows a "no 3D scene" notice.
        console.error(err);
      }
    }
    await loadScript("/solar-journey.js");
    solarPromise = null;
  })();

  return solarPromise;
}

/**
 * Public solar-system journey (the original NEXT experience).
 * The DOM below is the exact markup the engine in public/solar-journey.js
 * expects; React renders it once and the engine takes over the content.
 */
export default function SolarJourney({ lang }: { lang: "ar" | "en" }) {
  useEffect(() => {
    window.__SOLAR_LANG = lang;
    document.body.classList.remove("ar", "en");
    document.body.classList.add(lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    loadSolarEngine().catch((err) => console.error(err));
  }, [lang]);

  return (
    <>
      <canvas id="scene" aria-hidden="true"></canvas>
      <div className="vig" aria-hidden="true"></div>
      <div className="track" id="track" aria-hidden="true"></div>
      <div className="spots" id="spots"></div>

      <header className="hud">
        <button className="brand" id="brand" aria-label="NEXT — العودة للبداية">
          <svg
            width="26"
            height="26"
            viewBox="0 0 28 28"
            fill="none"
            stroke="#EEF1F6"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 21C9 12 15 9 25 5" />
            <path d="M17.5 3.5L25.5 4L23 11.5" />
          </svg>
          <span>NEXT</span>
        </button>
        <div className="hud-actions">
          <button className="lang" id="langBtn" aria-label="Switch language">
            EN
          </button>
          <button className="btn btn-p cta" data-go="5" data-t="navCta"></button>
        </div>
      </header>

      <main className="panels" id="panels">
        <section className="panel" data-section="0" data-side="center" aria-label="Intro">
          <div className="card hero">
            <div className="eyebrow">
              <i aria-hidden="true"></i>
              <span className="lbl" data-t="eyebrow"></span>
            </div>
            <h1 className="chrome" data-t="h1"></h1>
            <p className="lede" data-t="sub"></p>
            <div className="cta-row">
              <button className="btn btn-p" data-go="1" data-t="cta1"></button>
              <button className="btn btn-g" data-go="5" data-t="cta2"></button>
            </div>
            <div className="hint" aria-hidden="true">
              <span className="lbl" data-t="hint"></span>
              <svg
                width="14"
                height="22"
                viewBox="0 0 14 22"
                fill="none"
                stroke="#8A93A1"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M7 2v16M2 13l5 6 5-6" />
              </svg>
            </div>
          </div>
        </section>

        <section className="panel" data-section="1" data-side="start" aria-label="Work">
          <div className="card">
            <div className="kicker">
              <span className="dash" aria-hidden="true"></span>
              <span className="lbl" data-t="workLabel"></span>
            </div>
            <h2 className="chrome" data-t="workTitle"></h2>
            <div className="rows" id="rows"></div>
            <div className="mockbox" id="preview" aria-hidden="true"></div>
            <div className="meta">
              <div className="meta-top">
                <span className="lbl" id="curType"></span>
                <span className="idx" id="curIdx"></span>
              </div>
              <p className="desc" id="curDesc"></p>
              <p className="note" data-t="previewNote"></p>
            </div>
          </div>
        </section>

        <section className="panel" data-section="2" data-side="end" aria-label="Services">
          <div className="card">
            <div className="kicker">
              <span className="dash" aria-hidden="true"></span>
              <span className="lbl" data-t="buildLabel"></span>
            </div>
            <h2 className="chrome" data-t="buildTitle"></h2>
            <div className="svc" id="services"></div>
          </div>
        </section>

        <section className="panel" data-section="3" data-side="start" aria-label="Team">
          <div className="card">
            <div className="kicker">
              <span className="dash" aria-hidden="true"></span>
              <span className="lbl" data-t="duoLabel"></span>
            </div>
            <h2 className="chrome" data-t="duoTitle"></h2>
            <p
              className="desc"
              data-t="duoDesc"
              style={{
                fontSize: "14.5px",
                lineHeight: "var(--lh)",
                color: "var(--silver)",
                fontWeight: 300,
              }}
            ></p>
            <div className="members" id="members"></div>
          </div>
        </section>

        <section className="panel" data-section="4" data-side="end" aria-label="Process">
          <div className="card">
            <div className="kicker">
              <span className="dash" aria-hidden="true"></span>
              <span className="lbl" data-t="pathLabel"></span>
            </div>
            <h2 className="chrome" data-t="pathTitle"></h2>
            <div className="steps" id="steps"></div>
          </div>
        </section>

        <section className="panel" data-section="5" data-side="start" aria-label="Contact">
          <div className="card contact">
            <div className="kicker">
              <span className="dash" aria-hidden="true"></span>
              <span className="lbl" data-t="contactLabel"></span>
            </div>
            <h2 className="chrome" data-t="contactTitle"></h2>
            <p
              className="desc"
              data-t="contactSub"
              style={{
                fontSize: "15.5px",
                lineHeight: "var(--lh)",
                color: "var(--silver)",
                fontWeight: 300,
              }}
            ></p>
            <dl className="kv">
              <div>
                <dt data-t="k1"></dt>
                <dd dir="ltr" data-t="v1"></dd>
              </div>
              <div>
                <dt data-t="k2"></dt>
                <dd dir="ltr" data-t="v2"></dd>
              </div>
              <div>
                <dt data-t="k3"></dt>
                <dd dir="ltr" data-t="v3"></dd>
              </div>
            </dl>
            <div className="foot">
              <span>NEXT © 2026</span>
              <button className="lk" data-go="0" data-t="top"></button>
            </div>
          </div>
        </section>
      </main>

      <nav className="nav" id="nav" aria-label="Sections">
        <div className="nav-in">
          <span className="line" aria-hidden="true"></span>
          <span className="fill" id="navFill" aria-hidden="true"></span>
          <button className="node" data-go="0" aria-current="true">
            <span className="dot" aria-hidden="true"></span>
            <span className="nl" data-t="nav0"></span>
          </button>
          <button className="node" data-go="1">
            <span className="dot" aria-hidden="true"></span>
            <span className="nl" data-t="nav1"></span>
          </button>
          <button className="node" data-go="2">
            <span className="dot" aria-hidden="true"></span>
            <span className="nl" data-t="nav2"></span>
          </button>
          <button className="node" data-go="3">
            <span className="dot" aria-hidden="true"></span>
            <span className="nl" data-t="nav3"></span>
          </button>
          <button className="node" data-go="4">
            <span className="dot" aria-hidden="true"></span>
            <span className="nl" data-t="nav4"></span>
          </button>
          <button className="node" data-go="5">
            <span className="dot" aria-hidden="true"></span>
            <span className="nl" data-t="nav5"></span>
          </button>
        </div>
      </nav>

      <noscript>
        This experience needs JavaScript. / هذه التجربة تحتاج إلى JavaScript.
      </noscript>
    </>
  );
}
