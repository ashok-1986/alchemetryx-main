"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { DUR, EASE, STAGGER } from "@/lib/motion";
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

const INPUT_LABELS = [
  { t: "Spreadsheets", y: 124 },
  { t: "Chasing", y: 284 },
  { t: "In one person's head", y: 444 },
];
const OUTPUT_LABEL = { t: "Runs on its own", x: 820, y: 284 };

/**
 * Three separate lines run into one circle and leave as one line: the job held together by
 * spreadsheets, chasing and one person's memory, rebuilt into a system that runs on its own.
 * The HTML resting state is the finished drawing; GSAP only animates towards it.
 */
export function HeroConverge({ className }: { className?: string }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      const svg = root?.querySelector("svg");
      const clip = root?.querySelector("[data-clip]");
      const ring = root?.querySelector<SVGCircleElement>("[data-ring]");
      if (!root || !svg || !clip || !ring) return;

      const mm = gsap.matchMedia();
      // Motion spec §5: below 768px the drawing stays static.
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        // Sweep only across the part of the drawing that is on screen: map the wrapper's edges into SVG units.
        const box = root.getBoundingClientRect();
        const toSvg = svg.getScreenCTM()?.inverse();
        if (!toSvg) return;
        const left = new DOMPoint(box.left, box.top).matrixTransform(toSvg).x;
        const right = new DOMPoint(box.right, box.top).matrixTransform(toSvg).x;
        const ringLength = 2 * Math.PI * HUB.r;

        gsap
          .timeline()
          .fromTo(clip, { attr: { x: left, width: 0 } }, { attr: { width: MERGE_X - left }, duration: DUR.slow, ease: EASE.inOut })
          .fromTo(
            ring,
            { strokeDasharray: ringLength, strokeDashoffset: ringLength },
            { strokeDashoffset: 0, duration: DUR.base, ease: EASE.out },
            0.3,
          )
          .from("[data-mark]", { opacity: 0, scale: 0.95, svgOrigin: `${HUB.x} ${HUB.y}`, duration: DUR.fast, ease: EASE.out }, 0.7)
          .to(clip, { attr: { width: right - left }, duration: DUR.base, ease: EASE.out }, 0.8)
          .from("[data-label]", { opacity: 0, duration: DUR.fast, ease: EASE.out, stagger: STAGGER.tight }, 0.9)
          // Back to the full clip so a later resize never cuts the lines short.
          .set(clip, { attr: { x: FAR_LEFT, width: FAR_RIGHT - FAR_LEFT } });

        // Brief 11.7: a gold pulse along each route, left to right through the hub, one pass every 4s.
        root.querySelectorAll<SVGPathElement>("[data-pulse]").forEach((path, i) => {
          const length = path.getTotalLength();
          gsap.fromTo(
            path,
            { strokeDasharray: `140 ${length}`, strokeDashoffset: 140 },
            { strokeDashoffset: -length, duration: 2.4, ease: "none", repeat: -1, repeatDelay: 1.6, delay: 1.6 + i * 0.15 },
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
      <svg viewBox="0 0 1200 600" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
        <defs>
          <clipPath id="hero-converge-clip">
            <rect data-clip x={FAR_LEFT} y="0" width={FAR_RIGHT - FAR_LEFT} height="600" />
          </clipPath>
        </defs>

        <g
          clipPath="url(#hero-converge-clip)"
          fill="none"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
          className="stroke-[var(--color-gold)]"
        >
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

        <circle
          data-ring
          cx={HUB.x}
          cy={HUB.y}
          r={HUB.r}
          fill="none"
          strokeWidth="1.5"
          strokeOpacity="0.55"
          vectorEffect="non-scaling-stroke"
          className="stroke-[var(--color-gold)]"
        />

        <g data-mark>
          {/* Sapphire disc masks the line behind the mark */}
          <circle cx={HUB.x} cy={HUB.y} r="54" className="fill-[var(--color-sapphire)]" />
          <image href="/brand/alchemetryx-mark.png" x={HUB.x - 36} y={HUB.y - 36} width="72" height="72" />
        </g>

        {/* Labels are too small to read on phones; the role="img" label carries the meaning there. */}
        <g className="hidden md:block fill-[var(--color-slate)]" fontSize="20" fontWeight="300">
          {INPUT_LABELS.map((label) => (
            <text key={label.t} data-label x="240" y={label.y}>
              {label.t}
            </text>
          ))}
          <text data-label x={OUTPUT_LABEL.x} y={OUTPUT_LABEL.y}>
            {OUTPUT_LABEL.t}
          </text>
        </g>
      </svg>
    </div>
  );
}
