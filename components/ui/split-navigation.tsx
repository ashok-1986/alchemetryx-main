"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { COMPANY } from "@/lib/constants";
import { DUR, EASE, STAGGER } from "@/lib/motion";
import { NAV_ITEMS } from "@/components/chrome/nav-items";
import { Button } from "@/components/ui/button";
import { getLenis } from "@/components/motion/smooth-scroll";

gsap.registerPlugin(useGSAP);

/**
 * Page-drop navigation: the header stays on top and the menu drops down over the page.
 * Without JS the toggle is a plain #site-menu link and CSS :target reveals the panel.
 */
export function SplitNavigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  // True while the close animation runs, so the panel is not hidden mid-flight.
  const [closing, setClosing] = useState(false);
  const visible = open || closing;
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLAnchorElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const openMenu = () => {
    setClosing(false);
    setOpen(true);
  };
  // Closing plays the open timeline backwards at double speed; with no timeline it just hides.
  const closeMenu = () => {
    setOpen(false);
    const tl = tlRef.current;
    if (tl && tl.progress() > 0) {
      setClosing(true);
      tl.timeScale(2).reverse();
    }
  };
  const toggleMenu = () => (open ? closeMenu() : openMenu());

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          desktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
          mobile: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
        },
        (ctx) => {
          const tl = gsap.timeline({ paused: true, onReverseComplete: () => setClosing(false) });
          if (ctx.conditions?.desktop) {
            tl.fromTo(panelRef.current, { yPercent: -100 }, { yPercent: 0, duration: DUR.base, ease: EASE.out })
              .fromTo("[data-menu-scrim]", { opacity: 0 }, { opacity: 1, duration: DUR.base, ease: EASE.out }, 0)
              .fromTo(
                "[data-menu-link]",
                { yPercent: 100 },
                { yPercent: 0, duration: DUR.base, ease: EASE.out, stagger: STAGGER.tight },
                0, // whole open sequence ends at 0.9s, the spec's ceiling
              )
              .fromTo("[data-menu-fade]", { opacity: 0 }, { opacity: 1, duration: DUR.fast, ease: EASE.out }, DUR.fast);
          } else {
            // Motion spec §5: nothing but fades below 768px.
            tl.fromTo(panelRef.current, { opacity: 0 }, { opacity: 1, duration: DUR.fast, ease: EASE.out });
          }
          tlRef.current = tl;
          return () => {
            tlRef.current = null;
            setClosing(false); // a breakpoint change kills the timeline mid-close
          };
        },
      );
    },
    { scope: rootRef },
  );

  // Play the open animation once the panel has rendered visible.
  useEffect(() => {
    if (open) tlRef.current?.timeScale(1).play();
  }, [open]);

  // Close on route change (not on mount, so the #site-menu open below survives).
  const lastPathname = useRef(pathname);
  useEffect(() => {
    if (lastPathname.current === pathname) return;
    lastPathname.current = pathname;
    closeMenu();
  }, [pathname]);

  // Arriving on /#site-menu (the no-JS link target) opens the menu in React state too.
  useEffect(() => {
    if (window.location.hash === "#site-menu") {
      // location.replace resets CSS :target (replaceState alone does not), then tidy the bare "#".
      window.location.replace("#");
      history.replaceState(null, "", window.location.pathname + window.location.search);
      setOpen(true);
    }
  }, []);

  // While open: lock scroll, make the page behind inert (keeps Tab inside header + menu), Esc closes.
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const lenis = getLenis();
    const behind = [document.getElementById("main-content"), document.querySelector("footer")];

    lenis?.stop();
    html.style.overflow = "hidden";
    behind.forEach((el) => el && (el.inert = true));
    panelRef.current?.querySelector<HTMLElement>("nav a")?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeMenu();
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      behind.forEach((el) => el && (el.inert = false));
      html.style.overflow = "";
      lenis?.start();
    };
  }, [open]);

  return (
    <div ref={rootRef}>
      <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none px-[1em] lg:px-[2em] py-[0.5em] animate-in fade-in slide-in-from-top-5 duration-700 ease-out fill-mode-both">
        <div className="grid grid-cols-2 md:grid-cols-3 w-full pointer-events-auto items-start">
          {/* Logo (negative margin pulls the transparent PNG padding up) */}
          <div className="flex justify-start lg:justify-center self-start pt-2 -mt-5 lg:-mt-9 lg:col-start-2">
            <Link
              href="/"
              onClick={closeMenu}
              className="flex items-center shrink-0 transition-opacity hover:opacity-80"
              aria-label="Alchemetryx Home"
            >
              <Image
                src="/brand/main-logo.png"
                alt="Alchemetryx"
                width={400}
                height={200}
                className="hidden min-[380px]:block h-[70px] md:h-[100px] w-auto object-contain"
                priority
              />
              <Image
                src="/brand/alchemetryx-mark.png"
                alt="Alchemetryx"
                width={68}
                height={68}
                className="block min-[380px]:hidden h-[40px] w-auto object-contain mt-[26px]"
                priority
              />
            </Link>
          </div>

          {/* Actions */}
          <div className="flex justify-end items-center gap-3 md:gap-4 self-start pt-2 lg:col-start-3">
            {/* Desktop (lg+): Both buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <Button asChild size="sm" className="rounded-full bg-[var(--color-gold)] text-[var(--color-sapphire)] hover:bg-[var(--color-gold)]/90 border-transparent">
                <Link href="/week" onClick={closeMenu}>Check your score</Link>
              </Button>
              <Button asChild size="sm" className="rounded-full bg-transparent text-[var(--color-pearl)] border border-[var(--color-pearl)] hover:bg-[var(--color-pearl)] hover:text-[var(--color-sapphire)]">
                <Link href={COMPANY.primaryCtaHref} onClick={closeMenu}>Book a 30-minute call</Link>
              </Button>
            </div>

            {/* Tablet (md to lg): Check your score only */}
            <div className="hidden md:flex lg:hidden items-center">
              <Button asChild size="sm" className="rounded-full bg-[var(--color-gold)] text-[var(--color-sapphire)] hover:bg-[var(--color-gold)]/90 border-transparent">
                <Link href="/week" onClick={closeMenu}>Check your score</Link>
              </Button>
            </div>

            {/* Mobile (<md): Check your score (compact pill) */}
            <div className="flex md:hidden items-center mt-3 min-[380px]:mt-0">
              <Button asChild className="h-8 px-4 text-[10px] rounded-full bg-[var(--color-gold)] text-[var(--color-sapphire)] border-transparent hover:bg-[var(--color-gold)]/90">
                <Link href="/week" onClick={closeMenu}>Check your score</Link>
              </Button>
            </div>

            {/* An anchor so the menu opens via :target without JS; JS turns it into a toggle. */}
            <a
              ref={toggleRef}
              href="#site-menu"
              role="button"
              onClick={(e) => {
                e.preventDefault();
                toggleMenu();
              }}
              onKeyDown={(e) => {
                if (e.key === " ") {
                  e.preventDefault();
                  toggleMenu();
                }
              }}
              className="relative flex items-center justify-center px-4 md:px-6 py-2 md:py-2.5 mt-3 min-[380px]:mt-0 bg-[var(--color-pearl)] text-[var(--color-ink)] border border-[var(--color-pearl)] text-[10px] md:text-[11px] font-normal uppercase tracking-[0.2em] transition-colors rounded-full hover:bg-transparent hover:text-[var(--color-gold)]"
              style={{
                mixBlendMode: open ? "normal" : "difference",
                borderColor: open ? "var(--color-sapphire-line)" : "",
                backgroundColor: open ? "transparent" : "",
                color: open ? "var(--color-pearl)" : "",
              }}
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? "CLOSE" : "MENU"}
            </a>
          </div>
        </div>
      </header>

      {/* Scrim over the page below the dropped panel (desktop only; the panel fills the screen on mobile) */}
      <div
        data-menu-scrim
        data-open={visible}
        aria-hidden="true"
        onClick={closeMenu}
        className="invisible data-[open=true]:visible hidden md:block fixed inset-0 z-40 cursor-pointer bg-[var(--color-ink)]/60"
      />

      <div
        id="site-menu"
        ref={panelRef}
        data-open={visible}
        data-lenis-prevent
        className="invisible target:visible data-[open=true]:visible fixed inset-x-0 top-0 z-40 h-[100dvh] md:h-auto md:max-h-[100dvh] overflow-y-auto overscroll-contain bg-[var(--color-sapphire)] text-[var(--color-pearl)] border-b border-[var(--color-sapphire-line)] shadow-[0_24px_48px_-24px_var(--color-ink)]"
      >
        <div className="w-full max-w-[1440px] mx-auto px-[1em] lg:px-[2em] pt-[112px] md:pt-[144px] pb-10 md:pb-14 grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,340px)] md:gap-16 lg:gap-24">
          <nav aria-label="Main">
            <ul className="list-none m-0 p-0 border-t border-[var(--color-sapphire-line)]">
              {NAV_ITEMS.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <li key={item.label} className="overflow-hidden border-b border-[var(--color-sapphire-line)]">
                    <div data-menu-link>
                      <Link
                        href={item.href}
                        onClick={closeMenu}
                        aria-current={isActive ? "page" : undefined}
                        className={`group flex items-center gap-4 min-h-[60px] md:min-h-[80px] py-2 text-heading-lg font-light leading-none tracking-[-0.04em] transition-colors duration-300 focus-visible:[outline-offset:-4px] ${
                          isActive ? "text-[var(--color-gold)]" : "text-[var(--color-pearl)] hover:text-[var(--color-gold)]"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`size-2 shrink-0 rounded-full bg-[var(--color-gold)] transition-opacity duration-300 ${
                            isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                          }`}
                        />
                        {item.label}
                      </Link>
                    </div>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div data-menu-fade className="flex flex-col gap-10 md:justify-between">
            <div className="flex flex-col gap-3">
              <Button asChild size="lg" className="w-full rounded-full bg-[var(--color-gold)] text-[var(--color-sapphire)] hover:bg-[var(--color-gold)]/90 border-transparent font-normal text-base px-8 h-[52px]">
                <Link href="/week" onClick={closeMenu}>Check your score</Link>
              </Button>
              <Button asChild size="lg" className="w-full rounded-full bg-transparent text-[var(--color-pearl)] border border-[var(--color-pearl)] hover:bg-[var(--color-pearl)] hover:text-[var(--color-sapphire)] font-normal text-base px-8 h-[52px]">
                <Link href={COMPANY.primaryCtaHref} onClick={closeMenu}>Book a 30-minute call</Link>
              </Button>
            </div>

            <div className="flex flex-col gap-4 text-xs font-normal text-[var(--color-slate)]">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                <a
                  href={COMPANY.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-11 hover:text-[var(--color-gold)] transition-colors"
                  aria-label="Follow Alchemetryx on LinkedIn"
                >
                  <svg className="w-3.5 h-3.5 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.45a1.62 1.62 0 1 0 0 3.24 1.62 1.62 0 0 0 0-3.24" />
                  </svg>
                  <span>LinkedIn</span>
                </a>
                <a
                  href={COMPANY.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-11 hover:text-[var(--color-gold)] transition-colors"
                  aria-label="Follow Alchemetryx on Instagram"
                >
                  <svg className="w-3.5 h-3.5 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
                  </svg>
                  <span>Instagram</span>
                </a>
                <a
                  href={COMPANY.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-11 hover:text-[var(--color-gold)] transition-colors"
                  aria-label="Follow Alchemetryx on Facebook"
                >
                  <svg className="w-3.5 h-3.5 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                  <span>Facebook</span>
                </a>
              </div>
              <div className="text-[11px] tracking-wider">© {new Date().getFullYear()} Alchemetryx Ltd</div>
              <noscript>
                <a href="#" className="inline-flex min-h-11 items-center uppercase tracking-[0.2em] text-[var(--color-pearl)] hover:text-[var(--color-gold)]">
                  Close menu
                </a>
              </noscript>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
