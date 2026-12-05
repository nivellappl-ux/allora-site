"use client";

// Client behaviour layer for the ISA clone: Lenis smooth scroll, the fade page
// transition, and per-route initialisation of every Webflow / custom-code behaviour.
import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import Lenis from "lenis";
import { type Cleanup, qsa } from "./dom";
import {
  initAccordions, initCustomInputs, initDropdowns, initForms, initMissionScrub, initMobileNav, initParallax, initTabs,
  markCurrentLinks,
} from "./webflow";
import {
  initCourseQuery, initDirections, initHeroTabs, initListFilter, initPrinciples, initQuiz, initSliders,
  initTeamMarquee,
} from "./custom";

const FADE_MS = 300;

const fadeTargets = () => qsa(".main-wrapper, .footer");

/** Run one behaviour module; a failure in one must not break the page or the others. */
function safe(init: () => Cleanup): Cleanup {
  try {
    return init();
  } catch (err) {
    console.error("[isa-runtime]", err);
    return () => {};
  }
}

export function SiteRuntime() {
  const pathname = usePathname();
  const router = useRouter();
  const lenisRef = useRef<Lenis | null>(null);

  // Site-wide: Lenis (options copied from the source embed) + data-lenis-* controls.
  useEffect(() => {
    const root = document.documentElement;
    if ("ontouchstart" in window) root.classList.add("w-mod-touch");
    const lenis = new Lenis({
      lerp: 0.165,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.25,
      gestureOrientation: "vertical",
      syncTouch: false,
    });
    lenisRef.current = lenis;
    let raf = requestAnimationFrame(function loop(time) {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    });
    const onClick = (e: MouseEvent) => {
      const t = e.target as Element;
      if (t.closest("[data-lenis-start]")) lenis.start();
      if (t.closest("[data-lenis-stop]")) lenis.stop();
      const tg = t.closest<HTMLElement>("[data-lenis-toggle]");
      if (tg) {
        tg.classList.toggle("stop-scroll");
        if (tg.classList.contains("stop-scroll")) lenis.stop();
        else lenis.start();
      }
    };
    document.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("click", onClick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Site-wide: fade out before navigating to another internal page (source embed behaviour).
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element).closest<HTMLAnchorElement>("a[href]");
      if (!link || link.target || link.hasAttribute("download")) return;
      if (link.hostname !== window.location.hostname || link.href.includes("#")) return;
      const next = link.pathname + link.search;
      if (next === window.location.pathname + window.location.search) return; // same page: let the browser reload
      e.preventDefault();
      fadeTargets().forEach((el) => {
        el.style.transition = `opacity ${FADE_MS}ms ease`;
        el.style.opacity = "0";
      });
      window.setTimeout(() => router.push(next, { scroll: false }), FADE_MS);
    };
    // Capture phase: runs before next/link, which then skips the already-handled click.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  // Per route: reset scroll, fade in, and initialise every behaviour on the new DOM.
  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
    lenisRef.current?.resize();
    lenisRef.current?.start();

    // Links such as /servicos#gestao-de-carbono: bring the section into view once laid out.
    const hashTimer = window.setTimeout(() => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const target = id ? document.getElementById(id) : null;
      if (!target) return;
      if (lenisRef.current) lenisRef.current.scrollTo(target, { offset: -110 });
      else target.scrollIntoView({ behavior: "smooth" });
    }, 350);

    const fade = window.setTimeout(() => {
      fadeTargets().forEach((el) => {
        el.style.transition = `opacity ${FADE_MS}ms ease`;
        el.style.opacity = "1";
      });
    }, 10);

    const cleanups: Cleanup[] = [
      safe(() => markCurrentLinks(pathname)),
      safe(() => initDropdowns()),
      safe(() => initMobileNav()),
      safe(() => initTabs()),
      safe(() => initAccordions()),
      safe(() => initParallax()),
      safe(() => initMissionScrub()),
      safe(() => initForms()),
      safe(() => initCustomInputs()),
      safe(() => initSliders()),
      safe(() => initHeroTabs()),
      safe(() => initDirections()),
      safe(() => initPrinciples()),
      safe(() => initTeamMarquee()),
      safe(() => initCourseQuery(pathname)),
      safe(() => initQuiz()),
      safe(() => initListFilter()),
    ];
    // Images loading late change page height; keep Lenis' limits in sync.
    const ro = new ResizeObserver(() => lenisRef.current?.resize());
    ro.observe(document.body);

    return () => {
      window.clearTimeout(fade);
      window.clearTimeout(hashTimer);
      ro.disconnect();
      cleanups.reverse().forEach((c) => safe(() => { c(); return () => {}; }));
    };
  }, [pathname]);

  return null;
}
