"use client";

import React from "react";

interface ResponsiveHeroBannerProps {
  badgeNumber?: string;
  badgeText?: string;
  title?: string;
  highlight?: string;
  titleSuffix?: string;
  description?: string;
  primaryButtonText?: string;
  primaryButtonHref?: string;
  secondaryButtonText?: string;
  secondaryButtonHref?: string;
}

/**
 * Luvium's hero banner. Same layout pattern as the brief (badge, big
 * headline, button pair over a full-bleed backdrop) but built from the
 * site's own design tokens (css/site.css custom properties, mapped in
 * src/index.css) instead of a generic dark theme, with a decorative
 * ring/gradient backdrop instead of a stock photo, and with no header of
 * its own: the page's existing <header class="nav"> (with its working
 * theme toggle and mobile menu) sits above this and is left untouched.
 */
const ResponsiveHeroBanner: React.FC<ResponsiveHeroBannerProps> = ({
  badgeNumber = "10+",
  badgeText = "Years of Automotive Excellence",
  title = "Unlocking Capital for",
  highlight = "Underserved",
  titleSuffix = "Vehicle Dealerships",
  description = "Luvium provides a scalable floor plan finance solution tailored for dealerships in rural and underserved regions. Experience agility that major banks simply can't match.",
  primaryButtonText = "Begin Onboarding",
  primaryButtonHref = "/register.html",
  secondaryButtonText = "Learn More",
  secondaryButtonHref = "#why-us",
}) => {
  return (
    <section id="home" className="relative isolate w-full min-h-[100svh] overflow-hidden bg-bg text-text flex items-center pt-[132px] pb-[72px]">
      {/* decorative rings, in place of a stock background photo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-18vw] top-1/2 z-0 aspect-square w-[min(78vw,860px)] -translate-y-1/2 opacity-90"
      >
        <div className="absolute inset-0 rounded-full border border-line-strong" />
        <div className="absolute inset-[12%] rounded-full border border-line" />
        <div className="absolute inset-[25%] rounded-full border border-accent opacity-50 border-r-transparent border-b-transparent" />
        <div className="absolute inset-[38%] rounded-full border border-line bg-[radial-gradient(circle_at_35%_30%,var(--surface-2),transparent_70%)]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1180px] px-5">
        <div className="max-w-[16ch] animate-fade-slide-in-1 inline-flex items-center gap-3 rounded-full border border-line-strong py-2 pl-2 pr-4 text-[12px] font-semibold uppercase tracking-[.14em] text-accent-text">
          <span className="rounded-full bg-accent px-[11px] py-[7px] font-head text-[15px] font-bold leading-none text-accent-ink">
            {badgeNumber}
          </span>
          {badgeText}
        </div>

        <h1 className="animate-fade-slide-in-2 mt-7 max-w-[16ch] font-head text-[clamp(40px,6.4vw,96px)] font-bold leading-[.98] tracking-[-.035em]">
          {title} <span className="text-accent">{highlight}</span> {titleSuffix}
        </h1>

        <p className="animate-fade-slide-in-3 mt-7 max-w-[56ch] font-body text-[clamp(18px,1.6vw,21px)] text-muted">
          {description}
        </p>

        <div className="animate-fade-slide-in-4 mt-9 flex flex-wrap gap-3.5">
          <a
            href={primaryButtonHref}
            className="inline-flex items-center gap-2.5 rounded-xl bg-accent px-[26px] py-[15px] font-body text-base font-semibold text-accent-ink transition-[filter,transform] hover:brightness-110 hover:-translate-y-px"
          >
            {primaryButtonText}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </a>
          <a
            href={secondaryButtonHref}
            className="inline-flex items-center gap-2.5 rounded-xl border border-line-strong px-[26px] py-[15px] font-body text-base font-semibold text-text transition-colors hover:bg-surface"
          >
            {secondaryButtonText}
          </a>
        </div>
      </div>
    </section>
  );
};

export default ResponsiveHeroBanner;
