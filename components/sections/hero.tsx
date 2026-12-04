import { SectionFullBleed } from "@/components/sections/section-full-bleed";
import { HeroConverge } from "@/components/sections/hero-converge";
import { CircleExpandButton } from "@/components/ui/circle-expand-button";
import { COMPANY } from "@/lib/constants";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";

const HEADLINE = ["Take a day off.", "Your business keeps running."];

/** Stagger position for the CSS intro (globals.css reads --i). */
const order = (i: number) => ({ "--i": i }) as CSSProperties;

export function Hero() {
  return (
    <SectionFullBleed
      tone="dark"
      noPadding
      className="hero-expand relative pt-28 md:pt-32 pb-12 md:pb-16"
      containerClassName="flex flex-1 flex-col"
    >
      {/* Intro only: the mark inside the small frame before it opens. Hidden whenever the intro doesn't run. */}
      <div aria-hidden="true" className="hero-logo pointer-events-none absolute inset-0 grid place-items-center">
        <Image src="/brand/alchemetryx-mark.png" alt="" width={96} height={96} priority />
      </div>

      {/* Full-bleed drawing: cancels the container's edge padding so the lines reach both screen edges */}
      <HeroConverge className="flex-1 min-h-[30svh] md:min-h-[36svh] -mx-[1em] lg:-mx-[2em]" />

      <div className="mt-8 md:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-end">
        {/* Headline, bottom left. Lines rise in via CSS (.hero-line in globals.css) from first paint. */}
        <h1 className="lg:col-span-7 text-[clamp(3rem,7vw,5.5rem)] font-light leading-[1.02] tracking-[-0.04em]">
          {HEADLINE.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-1">
              <span className="hero-line block" style={order(i)}>
                {line}
              </span>
            </span>
          ))}
        </h1>

        {/* Supporting copy and CTAs, bottom right. Load-time CSS intro, not the scroll Reveal, which can leave the CTAs hidden until the visitor scrolls. */}
        <div className="lg:col-span-5">
          <p style={order(0)} className="hero-copy text-base md:text-lg font-light text-[var(--color-slate)] max-w-[48ch] leading-relaxed">
            One in six UK small business owners take no full days off in a year. We build the systems behind three things: routine work handled, numbers on demand and tools connected, without you in the middle. Nine questions show how much of your business already runs without you.
          </p>
          <p style={order(1)} className="hero-copy mt-4 text-sm font-light text-[var(--color-slate)] max-w-[65ch]">
            Source: <a href="https://www.tide.co/blog/tide-update/the-holiday-gap/" target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-[var(--color-gold)] transition-colors">Tide Business Benchmark Index 2026</a>, Censuswide survey of 500 UK small business owners, December 2025.
          </p>

          <div style={order(2)} className="hero-copy mt-8 flex flex-wrap items-center gap-6">
            <CircleExpandButton href="/week" variant="primary" size="lg">
              Check your score
            </CircleExpandButton>
            <Link
              href={COMPANY.primaryCtaHref}
              className="text-base font-normal text-[var(--color-pearl)] hover:text-[var(--color-gold)] underline underline-offset-4 transition-colors"
            >
              Book a call
            </Link>
          </div>
        </div>
      </div>
    </SectionFullBleed>
  );
}
