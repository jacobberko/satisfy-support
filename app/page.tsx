import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell, WorldStudy } from "./site-shell";

export const metadata: Metadata = {
  title: "Privacy & Support",
  description:
    "How Satisfy protects your privacy, plus help for the offline puzzle game.",
};

export default function Home() {
  return (
    <SiteShell current="home">
      <section className="home-hero">
        <div className="home-copy">
          <p className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            Privacy &amp; support
          </p>
          <h1>
            Quiet puzzles.
            <span>Nothing following you.</span>
          </h1>
          <p className="lede">
            Satisfy is a tactile puzzle journey designed to work offline. Your
            progress stays with you, on your device.
          </p>
          <div className="hero-actions">
            <Link className="button button-dark" href="/privacy">
              Read the privacy policy
              <span aria-hidden="true">↗</span>
            </Link>
            <Link className="button button-light" href="/support">
              Get support
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
        <WorldStudy />
      </section>

      <section className="promise-grid" aria-label="Satisfy privacy promises">
        <article className="promise-card">
          <span className="promise-number">01</span>
          <h2>Offline by design</h2>
          <p>The game does not need a connection to play.</p>
        </article>
        <article className="promise-card">
          <span className="promise-number">02</span>
          <h2>Stored on-device</h2>
          <p>Progress, settings, and generated audio stay local.</p>
        </article>
        <article className="promise-card">
          <span className="promise-number">03</span>
          <h2>No profiles</h2>
          <p>No accounts, ads, analytics, or tracking.</p>
        </article>
      </section>

      <section className="split-callout">
        <div>
          <p className="section-label">Simple on purpose</p>
          <h2>Your game is yours.</h2>
        </div>
        <p>
          Satisfy does not collect, transmit, share, or sell personal data.
          Explore the full policy or find answers to common questions.
        </p>
      </section>
    </SiteShell>
  );
}
