import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro, SiteShell } from "../site-shell";
import {
  EFFECTIVE_DATE,
  HAS_PLACEHOLDER_SUPPORT_EMAIL,
  SUPPORT_EMAIL,
} from "../site-config";

export const metadata: Metadata = {
  title: "Support",
  description:
    "Help, common questions, and contact information for the Satisfy puzzle game.",
};

const faqs = [
  {
    question: "Does Satisfy need an internet connection?",
    answer:
      "No. Satisfy is designed to play offline. Its puzzles, progress system, visuals, haptics, and locally generated audio do not require an account or network connection.",
  },
  {
    question: "Where is my progress saved?",
    answer:
      "Your progress and settings save automatically in the app's local storage on your device. They are not sent to Satisfy or synchronized through an account.",
  },
  {
    question: "How do I retry a puzzle?",
    answer:
      "You can return to a puzzle and try again. If a physics attempt misses, let the board settle before the next move. On the final route, an unsuccessful launch automatically rewinds the map for another attempt.",
  },
  {
    question: "What happens to generated audio?",
    answer:
      "Audio created by the game is cached only on your device so it can play smoothly. It is not uploaded or shared.",
  },
  {
    question: "How can I clear local game data?",
    answer:
      "Removing the app normally removes its local progress, settings, and cached audio. Your operating system may separately restore app data from a device backup that you control.",
  },
  {
    question: "What should I include in a bug report?",
    answer:
      "Tell us the puzzle number, what you expected, what happened, your device model, and your iOS version. A screenshot or short screen recording is useful when available.",
  },
];

export default function SupportPage() {
  return (
    <SiteShell current="support">
      <PageIntro
        eyebrow="Satisfy support"
        title="A calm place for help."
        description="Find quick answers, troubleshoot a puzzle, or send a note about something that does not feel right."
      />

      <section className="support-status" aria-label="Service status">
        <span className="status-orb" aria-hidden="true" />
        <div>
          <p className="section-label">Designed for offline play</p>
          <h2>No server status to wait on.</h2>
        </div>
        <p>
          Satisfy runs locally on your device. If something feels stuck, closing
          and reopening the app is a good first step.
        </p>
      </section>

      <section className="support-layout">
        <div className="faq-column">
          <div className="section-heading">
            <p className="section-label">Common questions</p>
            <h2>Start here.</h2>
          </div>
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <details key={faq.question}>
                <summary>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {faq.question}
                  <i aria-hidden="true">+</i>
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>

        <aside className="contact-panel">
          <p className="section-label">Still need a hand?</p>
          <h2>Send a note.</h2>
          <p>
            Support messages are handled by email. Please include the level
            number and a short description of what happened.
          </p>
          <a className="contact-button" href={`mailto:${SUPPORT_EMAIL}`}>
            <span>
              {HAS_PLACEHOLDER_SUPPORT_EMAIL ? (
                <small>Temporary support email</small>
              ) : (
                <small>Email support</small>
              )}
              {SUPPORT_EMAIL}
            </span>
            <span aria-hidden="true">↗</span>
          </a>
          {HAS_PLACEHOLDER_SUPPORT_EMAIL ? (
            <span className="replace-badge">Replace before publishing</span>
          ) : null}
          <div className="contact-note">
            <span aria-hidden="true">●</span>
            Satisfy has no accounts, so never send passwords or sensitive
            personal information.
          </div>
        </aside>
      </section>

      <section className="privacy-reminder">
        <div className="privacy-mark" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div>
          <p className="section-label">Your privacy</p>
          <h2>Help without a profile.</h2>
        </div>
        <p>
          The app itself does not collect or transmit data. Read the full{" "}
          <Link href="/privacy">privacy policy</Link>, effective {EFFECTIVE_DATE}.
        </p>
      </section>
    </SiteShell>
  );
}
