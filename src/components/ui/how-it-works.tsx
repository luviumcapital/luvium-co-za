"use client";

import React from "react";

interface Step {
  icon: string;
  title: string;
  body: string;
}

/**
 * "How it works" steps, placed right after the hero. Copy is pulled
 * verbatim from the site's own existing FAQ/secure-section content
 * (no new claims or figures) so it stays accurate while giving the
 * process a clearer, scannable shape. Icons reuse the existing
 * public/img/icons.svg sprite; styling follows the same brand tokens
 * as the hero (src/index.css @theme inline), so it tracks the
 * dark/light toggle automatically. No inline styles, so the CSP is
 * unaffected.
 */
const steps: Step[] = [
  {
    icon: "car-profile",
    title: "Apply",
    body: "Our AI-driven onboarding process minimizes paperwork and speeds up approval.",
  },
  {
    icon: "sliders-horizontal",
    title: "Get Assessed",
    body: "We look at your dealership's sales history, inventory turnover, and market location - assessed individually, not against a rigid checklist.",
  },
  {
    icon: "lightning",
    title: "Get Funded",
    body: "A revolving credit line secured by your own inventory, approved in days rather than the weeks a bank takes.",
  },
  {
    icon: "cpu",
    title: "Track & Repay",
    body: "Real-time inventory tracking and automated liquidity management keep the line in sync with what's on your floor.",
  },
];

const HowItWorks: React.FC = () => {
  return (
    <section className="sec" aria-labelledby="how-it-works-h">
      <div className="wrap">
        <div className="max-w-[56ch]">
          <p className="font-body text-[13px] font-semibold uppercase tracking-[.14em] text-accent-text">
            The process
          </p>
          <h2
            id="how-it-works-h"
            className="mt-2 font-head text-[clamp(28px,3.4vw,40px)] font-bold leading-[1.05] tracking-[-.02em] text-text"
          >
            How Luvium Floor Plan Works
          </h2>
        </div>

        <ol className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="rounded-2xl border border-line bg-surface p-6"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent font-head text-[14px] font-bold text-accent-ink">
                  {i + 1}
                </span>
                <svg className="h-5 w-5 text-accent" aria-hidden="true">
                  <use href={`/img/icons.svg#i-${step.icon}`} />
                </svg>
              </div>
              <h3 className="mt-4 font-head text-[18px] font-bold text-text">
                {step.title}
              </h3>
              <p className="mt-2 font-body text-[15px] leading-relaxed text-muted">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default HowItWorks;
