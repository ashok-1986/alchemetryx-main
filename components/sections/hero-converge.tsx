"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

// viewBox is 1200 x 600 with the hub at its centre. The straight runs reach far past the
// viewBox so the lines meet both screen edges at any width; the wrapper clips the excess.
const HUB = { x: 600, y: 300, r: 180 };
const MERGE_X = 700;
const FAR_LEFT = -1600;
const FAR_RIGHT = 2800;

const INPUTS = [
  `M${FAR_LEFT},140 H460 C580,140 600,300 ${MERGE_X},300`,
  `M${FAR_LEFT},300 H${MERGE_X}`,
  `M${FAR_LEFT},460 H460 C580,460 600,300 ${MERGE_X},300`,
];
const OUTPUT = `M${MERGE_X},300 H${FAR_RIGHT}`;

// Wording carried over from the approved system diagram this replaced.
const LEFT_X = 160;
const RIGHT_X = 820;
const INPUT_LABELS = [
  { t: "Spreadsheets", s: "Five tabs, ninety columns", y: 140 },
  { t: "Chasing", s: "Invoices, updates, people", y: 300 },
  { t: "In one person's head", s: "Only they know the order", y: 460 },
];
const OUTPUT_LABEL = { t: "Runs on its own", s: "Nobody has to remember", y: 300 };

/**
 * Three separate lines run into one circle and leave as one line: the job held together by
 * spreadsheets, chasing and one person's memory, rebuilt into a system that runs on its own.
 * The intro is CSS (globals.css, .hero-converge-*) so it starts on first paint instead of
 * replaying after hydration; GSAP only runs the looping pulses.
 */
export function HeroConverge({ className }: { className?: string }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      // Motion spec §5: below 768px the drawing stays static.
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        // Brief 11.7: a gold pulse along each route, left to right through the hub, one pass every 4s.
        rootRef.current?.querySelectorAll<SVGPathElement>("[data-pulse]").forEach((path, i) => {
          const length = path.getTotalLength();
          gsap.fromTo(
            path,
            { strokeDasharray: `140 ${length}`, strokeDashoffset: 140 },
            { strokeDashoffset: -length, duration: 2.4, ease: "none", repeat: -1, repeatDelay: 1.6, delay: 2.2 + i * 0.15 },
          );
        });
      });
    },
    { scope: rootRef },
  );

  return (
    <div
      ref={rootRef}
      role="img"
      aria-label="How the work changes: Three things that make the owner the bottleneck (spreadsheets, chasing, and knowledge held in their head) pass through one rebuilt system and come out as one place, live numbers, and a job that runs without them."
      className={cn("relative overflow-hidden select-none", className)}
    >
      <svg
        viewBox="0 0 1200 600"
        className="hero-converge-draw absolute inset-0 h-full w-full overflow-visible"
        aria-hidden="true"
      >
        <g fill="none" strokeWidth="1.5" vectorEffect="non-scaling-stroke" className="stroke-[var(--color-gold)]">
          <g strokeOpacity="0.55">
            {INPUTS.map((d) => (
              <path key={d} d={d} vectorEffect="non-scaling-stroke" />
            ))}
            <path d={OUTPUT} vectorEffect="non-scaling-stroke" />
          </g>
          {/* Pulses start invisible (empty dash); GSAP gives them their dash. */}
          <g strokeDasharray="0 1">
            {INPUTS.map((d) => (
              <path key={d} d={`${d} H${FAR_RIGHT}`} data-pulse vectorEffect="non-scaling-stroke" />
            ))}
          </g>
        </g>

        <g className="hero-converge-hub">
          <circle
            cx={HUB.x}
            cy={HUB.y}
            r={HUB.r}
            fill="none"
            strokeWidth="1.5"
            strokeOpacity="0.55"
            vectorEffect="non-scaling-stroke"
            className="stroke-[var(--color-gold)]"
          />
          {/* Sapphire disc masks the line behind the mark */}
          <circle cx={HUB.x} cy={HUB.y} r="54" className="fill-[var(--color-sapphire)]" />
          <image href="/brand/alchemetryx-mark.png" x={HUB.x - 36} y={HUB.y - 36} width="72" height="72" />
        </g>

        {/* Labels are too small to read on phones; the role="img" label carries the meaning there. */}
        <g className="hero-converge-labels hidden md:block" fontWeight="300">
          <text x={LEFT_X} y="56" fontSize="20" letterSpacing="0.2em" className="fill-[var(--color-slate)]">
            RIGHT NOW
          </text>
          <text x={RIGHT_X} y="56" fontSize="20" letterSpacing="0.2em" className="fill-[var(--color-gold)]">
            AFTER
          </text>
          {[...INPUT_LABELS.map((l) => ({ ...l, x: LEFT_X })), { ...OUTPUT_LABEL, x: RIGHT_X }].map((l) => (
            <g key={l.t}>
              <text x={l.x} y={l.y - 16} fontSize="28" className="fill-[var(--color-pearl)]">
                {l.t}
              </text>
              <text x={l.x} y={l.y + 34} fontSize="22" className="fill-[var(--color-slate)]">
                {l.s}
              </text>
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}
