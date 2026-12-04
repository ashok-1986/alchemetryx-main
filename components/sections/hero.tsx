import { SectionFullBleed } from "@/components/sections/section-full-bleed";
import { SplitLines } from "@/components/motion/split-lines";
import { HeroConverge } from "@/components/sections/hero-converge";
import { CircleExpandButton } from "@/components/ui/circle-expand-button";
import { COMPANY } from "@/lib/constants";
import { DUR } from "@/lib/motion";
import Link from "next/link";

export function Hero() {
  return (
    <SectionFullBleed
      tone="dark"
      noPadding
      className="pt-28 md:pt-32 pb-12 md:pb-16"
      containerClassName="flex flex-1 flex-col"
    >
      {/* Full-bleed drawing: cancels the container's edge padding so the lines reach both screen edges */}
      <HeroConverge className="flex-1 min-h-[30svh] md:min-h-[36svh] -mx-[1em] lg:-mx-[2em]" />

      <div className="mt-8 md:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-end">
        {/* Headline, bottom left */}
        <div className="lg:col-span-7">
          <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-gold)] mb-6 md:mb-8">
            For UK owner-led businesses, 10 to 50 staff
          </p>
          <SplitLines
            lines={["Take a day off.", "Your business keeps running."]}
            duration={DUR.slow}
            className="text-[clamp(3rem,7vw,5.5rem)] font-light leading-[1.02] tracking-[-0.04em]"
          />
        </div>

        {/* Supporting copy and CTAs, bottom right. No scroll Reveal: in the hero it can leave the CTAs hidden until the visitor scrolls. */}
        <div className="lg:col-span-5">
          <p className="text-base md:text-lg font-light text-[var(--color-slate)] max-w-[48ch] leading-relaxed">
            One in six UK small business owners take no full days off in a year. We build the systems behind three things: routine work handled, numbers on demand and tools connected, without you in the middle. Nine questions show how much of your business already runs without you.
          </p>
          <p className="mt-4 text-sm font-light text-[var(--color-slate)] max-w-[65ch]">
            Source: <a href="https://www.tide.co/blog/tide-update/the-holiday-gap/" target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-[var(--color-gold)] transition-colors">Tide Business Benchmark Index 2026</a>, Censuswide survey of 500 UK small business owners, December 2025.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6">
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
