import Link from "next/link";
import type { ReactNode } from "react";
import { EFFECTIVE_DATE } from "./site-config";

type SiteShellProps = {
  children: ReactNode;
  current: "home" | "privacy" | "support";
};

const navItems = [
  { href: "/privacy", label: "Privacy", id: "privacy" },
  { href: "/support", label: "Support", id: "support" },
] as const;

export function SiteShell({ children, current }: SiteShellProps) {
  return (
    <div className="site-frame">
      <header className="site-header">
        <Link className="wordmark" href="/" aria-label="Satisfy home">
          satisfy
        </Link>
        <nav aria-label="Primary navigation">
          {navItems.map((item) => (
            <Link
              key={item.id}
              className={current === item.id ? "nav-link is-current" : "nav-link"}
              href={item.href}
              aria-current={current === item.id ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </header>

      <main>{children}</main>

      <footer className="site-footer">
        <Link className="footer-wordmark" href="/">
          satisfy
        </Link>
        <div className="footer-meta">
          <span>Offline puzzle journey</span>
          <span>Effective {EFFECTIVE_DATE}</span>
          <span>© 2026 Satisfy</span>
        </div>
      </footer>
    </div>
  );
}

export function WorldStudy() {
  return (
    <div className="world-study" aria-hidden="true">
      <div className="world-shadow" />
      <div className="world-board">
        <span className="territory territory-one" />
        <span className="territory territory-two" />
        <span className="territory territory-three" />
        <span className="territory territory-four" />
        <span className="territory territory-five" />
        <span className="route-line route-one" />
        <span className="route-line route-two" />
        <span className="route-line route-three" />
        <span className="route-node node-one" />
        <span className="route-node node-two" />
        <span className="route-node node-three" />
        <span className="route-node node-four" />
      </div>
      <div className="world-caption">
        <span>20 places</span>
        <span>one continuous route</span>
      </div>
    </div>
  );
}

type PageIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageIntro({ eyebrow, title, description }: PageIntroProps) {
  return (
    <header className="page-intro">
      <p className="eyebrow">
        <span className="eyebrow-dot" aria-hidden="true" />
        {eyebrow}
      </p>
      <h1>{title}</h1>
      <p>{description}</p>
    </header>
  );
}
