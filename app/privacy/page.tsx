import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro, SiteShell } from "../site-shell";
import {
  EFFECTIVE_DATE,
  HAS_PLACEHOLDER_SUPPORT_EMAIL,
  SUPPORT_EMAIL,
} from "../site-config";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "The Satisfy privacy policy: no accounts, ads, analytics, tracking, or transmitted data.",
};

const notCollected = [
  "Names or contact details",
  "Device identifiers",
  "Location",
  "Gameplay analytics",
  "Advertising data",
  "Purchase or financial data",
];

export default function PrivacyPage() {
  return (
    <SiteShell current="privacy">
      <PageIntro
        eyebrow={`Privacy policy · Effective ${EFFECTIVE_DATE}`}
        title="Made to be played, not watched."
        description="Satisfy is an offline puzzle game. It does not collect personal information or send gameplay data anywhere."
      />

      <section className="policy-summary" aria-labelledby="summary-title">
        <div>
          <p className="section-label">The short version</p>
          <h2 id="summary-title">Nothing leaves the game.</h2>
        </div>
        <p>
          There are no accounts, advertisements, analytics, tracking tools, or
          data brokers in Satisfy. We do not collect, transmit, share, or sell
          personal data.
        </p>
      </section>

      <div className="policy-layout">
        <aside className="policy-index" aria-label="Privacy policy sections">
          <p>In this policy</p>
          <ol>
            <li>On-device information</li>
            <li>Data collection</li>
            <li>Network activity</li>
            <li>Children&apos;s privacy</li>
            <li>Your choices</li>
            <li>Policy updates</li>
            <li>Contact</li>
          </ol>
        </aside>

        <article className="policy-article">
          <section id="on-device">
            <span className="policy-count">01</span>
            <div>
              <h2>Information stored on your device</h2>
              <p>
                Satisfy stores game progress and settings locally so your puzzle
                journey can continue between sessions. Audio created by the game
                is also cached locally to make playback immediate and reliable.
              </p>
              <p>
                This information stays inside the app&apos;s storage on your
                device. Satisfy cannot access it remotely, and we do not receive
                a copy.
              </p>
            </div>
          </section>

          <section id="collection">
            <span className="policy-count">02</span>
            <div>
              <h2>Information we do not collect</h2>
              <p>
                The app has no account system, advertisements, analytics,
                tracking, or profiling. In particular, we do not collect:
              </p>
              <ul className="data-grid">
                {notCollected.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p>
                Because we do not collect data, we do not sell it, rent it, or
                share it with third parties.
              </p>
            </div>
          </section>

          <section id="network">
            <span className="policy-count">03</span>
            <div>
              <h2>Network activity and third parties</h2>
              <p>
                Satisfy is designed to work offline. The app does not transmit
                information to us or to third parties. It does not include
                advertising networks, analytics services, or social login tools.
              </p>
            </div>
          </section>

          <section id="children">
            <span className="policy-count">04</span>
            <div>
              <h2>Children&apos;s privacy</h2>
              <p>
                Satisfy does not knowingly collect personal information from
                anyone, including children. The game does not contain accounts,
                public profiles, messaging, user-generated content, or targeted
                advertising.
              </p>
            </div>
          </section>

          <section id="choices">
            <span className="policy-count">05</span>
            <div>
              <h2>Your choices and local data</h2>
              <p>
                Progress and settings are controlled from your device. Removing
                the app normally removes its local information, subject to any
                device backups you manage through your operating system. Satisfy
                does not receive or control those backups.
              </p>
            </div>
          </section>

          <section id="updates">
            <span className="policy-count">06</span>
            <div>
              <h2>Changes to this policy</h2>
              <p>
                If Satisfy&apos;s privacy practices change, this page will be
                updated before the change takes effect and the effective date
                will be revised. The current policy is effective{" "}
                {EFFECTIVE_DATE}.
              </p>
            </div>
          </section>

          <section id="contact">
            <span className="policy-count">07</span>
            <div>
              <h2>Contact</h2>
              <p>
                Questions about this policy can be sent to the support address
                below.
              </p>
              <a className="email-card" href={`mailto:${SUPPORT_EMAIL}`}>
                <span>
                  {HAS_PLACEHOLDER_SUPPORT_EMAIL ? (
                    <small>Temporary support email</small>
                  ) : (
                    <small>Email support</small>
                  )}
                  {SUPPORT_EMAIL}
                </span>
                {HAS_PLACEHOLDER_SUPPORT_EMAIL ? (
                  <span className="replace-badge">Replace before publishing</span>
                ) : null}
              </a>
              <p className="support-crosslink">
                Looking for gameplay help?{" "}
                <Link href="/support">Visit Satisfy support.</Link>
              </p>
            </div>
          </section>
        </article>
      </div>
    </SiteShell>
  );
}
