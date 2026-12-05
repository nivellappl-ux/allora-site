// Re-implementation of the Webflow runtime pieces the site uses: dropdowns, the mobile
// navbar, tabs, forms, custom inputs and the IX2 interactions exported from the site
// (docs/research/isacademy/ix2.pretty.json). Each init returns its cleanup.
import { type Cleanup, collapse, expand, isDesktop, on, qsa, tween } from "./dom";

/** IX targets without "use event target" apply to every match on the page. */
const underlays = (styles: Parameters<typeof tween>[1], ms = 0) =>
  qsa(".navbar_underlay").forEach((el) => tween(el, styles, ms));

/* ---------------------------------------------------------------- dropdowns */
// IX "Navbar Dropdown | Opens/Closes" (a, a-2) on desktop and the mobile variants (a-9, a-10).
export function initDropdowns(): Cleanup {
  const offs: Cleanup[] = [];
  const timers = new Map<HTMLElement, number>();
  const openSet = new Set<HTMLElement>();

  const parts = (dd: HTMLElement) => ({
    toggle: dd.querySelector<HTMLElement>(".w-dropdown-toggle"),
    nav: dd.querySelector<HTMLElement>(".w-dropdown-list"),
    list: dd.querySelector<HTMLElement>(".nav-link_dropdown_list"),
    isNav: dd.classList.contains("nav-link_dropdown"),
  });

  const open = (dd: HTMLElement) => {
    window.clearTimeout(timers.get(dd));
    if (openSet.has(dd)) return;
    openSet.add(dd);
    // Only one dropdown is open at a time.
    [...openSet].filter((o) => o !== dd).forEach((o) => close(o));
    const { toggle, nav, list, isNav } = parts(dd);
    toggle?.classList.add("w--open");
    toggle?.setAttribute("aria-expanded", "true");
    nav?.classList.add("w--open");
    if (!isNav) return;
    tween(list, { transform: "translate3d(0, 15px, 0)", opacity: "0" });
    if (isDesktop()) {
      qsa(".navbar_underlay").forEach((el) => {
        if (getComputedStyle(el).display === "none") tween(el, { opacity: "0" });
      });
      underlays({ display: "block" });
      requestAnimationFrame(() => {
        underlays({ opacity: "1" }, 400);
        tween(list, { transform: "translate3d(0, 0px, 0)", opacity: "1" }, 400);
      });
    } else {
      if (nav) nav.style.height = "0px";
      requestAnimationFrame(() => {
        expand(nav, 400);
        tween(list, { transform: "translate3d(0, 0px, 0)", opacity: "1" }, 400);
      });
    }
  };

  const close = (dd: HTMLElement, immediate = false) => {
    if (!openSet.has(dd)) return;
    openSet.delete(dd);
    const { toggle, nav, list, isNav } = parts(dd);
    const finish = () => {
      if (openSet.has(dd)) return;
      toggle?.classList.remove("w--open");
      toggle?.setAttribute("aria-expanded", "false");
      nav?.classList.remove("w--open");
      if (nav) nav.style.height = "";
      if (isNav && isDesktop() && !openSet.size) underlays({ display: "none" });
    };
    if (!isNav || immediate) return finish();
    tween(list, { transform: "translate3d(0, 15px, 0)", opacity: "0" }, 400);
    if (isDesktop()) {
      if (!openSet.size) underlays({ opacity: "0" }, 400);
    } else collapse(nav, 400);
    timers.set(dd, window.setTimeout(finish, 400));
  };

  for (const dd of qsa(".w-dropdown")) {
    const toggle = dd.querySelector<HTMLElement>(".w-dropdown-toggle");
    const hover = dd.dataset.hover === "true";
    const delay = Number(dd.dataset.delay || 0);
    const touch = document.documentElement.classList.contains("w-mod-touch");
    if (toggle) {
      offs.push(on(toggle, "click", (e) => {
        e.preventDefault();
        if (openSet.has(dd)) close(dd);
        else open(dd);
      }));
    }
    if (hover) {
      offs.push(on(dd, "mouseenter", () => { if (isDesktop() && !touch) open(dd); }));
      offs.push(on(dd, "mouseleave", () => {
        if (!isDesktop() || touch) return;
        window.clearTimeout(timers.get(dd));
        timers.set(dd, window.setTimeout(() => close(dd), delay));
      }));
    }
  }
  offs.push(on(document, "click", (e) => {
    const t = e.target as Element;
    openSet.forEach((dd) => { if (!dd.contains(t) && isDesktop()) close(dd); });
  }));
  return () => {
    offs.forEach((f) => f());
    timers.forEach((t) => window.clearTimeout(t));
    [...openSet].forEach((dd) => close(dd, true));
  };
}

/* ------------------------------------------------------------- mobile menu */
// IX "Navbar | Show" (a-3) / "Navbar | Hide" (a-4), tablet and mobile only.
// The IX targets are page-wide selectors, so every navbar copy on the page (the home hero
// embeds a second one) opens and closes together, exactly as on the source.
export function initMobileNav(): Cleanup {
  const buttons = qsa(".nav-menu-buttton");
  if (!buttons.length) return () => {};
  const all = (sel: string, styles: Parameters<typeof tween>[1], ms = 0) =>
    qsa(sel).forEach((el) => tween(el, styles, ms));
  let opened = false;
  let timer = 0;

  const show = () => {
    opened = true;
    window.clearTimeout(timer);
    all(".nav-menu", { transform: "translate3d(0, 15%, 0)", opacity: "0", display: "flex" });
    underlays({ opacity: "0", display: "block" });
    requestAnimationFrame(() => {
      all(".nav-menu", { transform: "translate3d(0, 0%, 0)", opacity: "1" }, 400);
      all(".nav-menu_buttton-line.is-top", { transform: "translate3d(0, 0rem, 0) rotateZ(45deg)" }, 400);
      all(".nav-menu_buttton-line.is-middle", { opacity: "0" }, 400);
      all(".nav-menu_buttton-line.is-bottom", { transform: "translate3d(0, 0rem, 0) rotateZ(-45deg)" }, 400);
      underlays({ opacity: "1" }, 400);
    });
  };
  const hide = () => {
    opened = false;
    all(".nav-menu", { transform: "translate3d(0, 15%, 0)", opacity: "0" }, 400);
    all(".nav-menu_buttton-line.is-top", { transform: "translate3d(0, -0.375rem, 0) rotateZ(0deg)" }, 400);
    all(".nav-menu_buttton-line.is-middle", { opacity: "1" }, 400);
    all(".nav-menu_buttton-line.is-bottom", { transform: "translate3d(0, 0.375rem, 0) rotateZ(0deg)" }, 400);
    underlays({ opacity: "0" }, 400);
    timer = window.setTimeout(() => {
      all(".nav-menu", { display: "none" });
      underlays({ display: "none" });
    }, 400);
  };
  const reset = () => {
    opened = false;
    window.clearTimeout(timer);
    qsa(".nav-menu, .navbar_underlay, .nav-menu_buttton-line").forEach((el) => el.removeAttribute("style"));
  };

  const offs = buttons.map((btn) => on(btn, "click", () => {
    if (isDesktop()) return;
    if (opened) hide();
    else show();
  }));
  offs.push(on(document, "click", (e) => {
    if (opened && (e.target as Element).closest(".navbar_underlay")) hide();
  }));
  let desktop = isDesktop();
  offs.push(on(window, "resize", () => {
    if (isDesktop() !== desktop) { desktop = isDesktop(); reset(); }
  }));
  return () => { offs.forEach((f) => f()); reset(); };
}

/* -------------------------------------------------------------------- tabs */
export function initTabs(): Cleanup {
  const offs: Cleanup[] = [];
  for (const tabs of qsa(".w-tabs")) {
    const durIn = Number(tabs.dataset.durationIn || 300);
    const durOut = Number(tabs.dataset.durationOut || 100);
    const links = qsa(":scope > .w-tab-menu > .w-tab-link", tabs);
    const panes = qsa(":scope > .w-tab-content > .w-tab-pane", tabs);
    for (const link of links) {
      offs.push(on(link, "click", (e) => {
        e.preventDefault();
        const name = link.dataset.wTab;
        if (link.classList.contains("w--current")) return;
        links.forEach((l) => {
          const active = l === link;
          l.classList.toggle("w--current", active);
          l.setAttribute("aria-selected", String(active));
          l.tabIndex = active ? 0 : -1;
        });
        const current = panes.find((p) => p.classList.contains("w--tab-active"));
        const next = panes.find((p) => p.dataset.wTab === name);
        tween(current, { opacity: "0" }, durOut);
        window.setTimeout(() => {
          current?.classList.remove("w--tab-active");
          if (current) current.style.opacity = "";
          if (!next) return;
          tween(next, { opacity: "0" });
          next.classList.add("w--tab-active");
          requestAnimationFrame(() => tween(next, { opacity: "1" }, durIn));
        }, durOut);
      }));
    }
  }
  return () => offs.forEach((f) => f());
}

/* ------------------------------------------------- click accordions (IX) */
// "FAQ | Show/Hide" (a-7/a-8) and "Course Modules | Open/Close" (a-11/a-12).
function accordion(itemSel: string, navSel: string, openBg: string, iconRotate: string, extra?: (item: HTMLElement, open: boolean) => void): Cleanup {
  const offs: Cleanup[] = [];
  for (const item of qsa(itemSel)) {
    const nav = item.querySelector<HTMLElement>(navSel);
    const icon = item.querySelector<HTMLElement>(".icon.is-24x24");
    const baseBg = getComputedStyle(item).backgroundColor;
    let opened = false;
    tween(nav, { height: "0px" });
    offs.push(on(item, "click", (e) => {
      if ((e.target as Element).closest("a") && nav?.contains(e.target as Node)) return;
      opened = !opened;
      if (opened) expand(nav, 400);
      else collapse(nav, 400);
      tween(item, { backgroundColor: opened ? openBg : baseBg }, 400);
      tween(icon, { transform: opened ? iconRotate : "rotateX(0deg)" }, 400);
      extra?.(item, opened);
    }));
    offs.push(() => { item.removeAttribute("style"); nav?.removeAttribute("style"); icon?.removeAttribute("style"); });
  }
  return () => offs.forEach((f) => f());
}

export function initAccordions(): Cleanup {
  const faq = accordion(".faq-item", ".faq-item_nav", "var(--background-hover)", "rotateX(180deg)");
  const modules = accordion(".courses-modules_dropdown", ".courses-modules_dropdown_nav", "var(--background-primary)", "rotateX(135deg)",
    (item, open) => {
      const ic = item.querySelector<HTMLElement>(".courses-modules_dropdown_toggle_icon");
      if (!ic) return;
      if (!ic.dataset.baseBg) ic.dataset.baseBg = getComputedStyle(ic).backgroundColor;
      tween(ic, { backgroundColor: open ? "var(--background-secondary)" : ic.dataset.baseBg }, 400);
    });
  return () => { faq(); modules(); };
}

/* ---------------------------------------------------------------- parallax */
// "Block | Image Parallax" (a-5): children .image-parallax move -10% → 10% while the trigger crosses the viewport.
// "Hero Image | Parallax" (a-6): every .hero-image moves 0% → 15%.
const BLOCK_PARALLAX = ["155e4013-7341-ac94-787a-05909945e88c", "e6771f3a-aa45-94c7-b0a6-7badc0efd5de",
  "92b6e338-3e08-6a97-bd5d-e4efd5b2b9cb", "692c4c7f-eb89-79f8-5bcc-140187da88f3"];
const HERO_PARALLAX = ["4cada7bc-c6bb-bc63-7923-c131b6b193a3", "908ebcbd-e151-9bd1-03ff-fec3b0a74946",
  "dd02b5f5-2d16-5fc4-08ca-f841fa00d1ab", "ca081ee1-46c1-60a6-4734-9257240765aa", "daab6905-205f-0666-1079-df6d5390e909",
  "d0cb4bda-75da-fbc4-4fc4-7d4f4dfc4fc3", "37a0040c-6541-cee7-d1dd-4e09f8c80f6d"];

export function initParallax(): Cleanup {
  const byId = (ids: string[]) => ids.flatMap((id) => qsa(`[data-w-id="${id}"]`));
  const blocks = byId(BLOCK_PARALLAX).map((t) => ({ t, targets: qsa(".image-parallax", t), from: -10, to: 10 }));
  const heroes = byId(HERO_PARALLAX).map((t) => ({ t, targets: qsa(".hero-image"), from: 0, to: 15 }));
  const all = [...blocks, ...heroes].filter((x) => x.targets.length);
  if (!all.length) return () => {};
  let raf = 0;
  const update = () => {
    raf = 0;
    const vh = window.innerHeight;
    for (const { t, targets, from, to } of all) {
      const r = t.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      const y = from + (to - from) * p;
      targets.forEach((el) => { el.style.transform = `translate3d(0, ${y}%, 0)`; });
    }
  };
  const schedule = () => { if (!raf) raf = requestAnimationFrame(update); };
  update();
  const offA = on(window, "scroll", schedule, { passive: true });
  const offB = on(window, "resize", schedule);
  return () => {
    offA(); offB(); cancelAnimationFrame(raf);
    all.forEach(({ targets }) => targets.forEach((el) => { el.style.transform = ""; }));
  };
}

/* ------------------------------------------------- IX3 (GSAP ScrollTrigger) */
// The only IX3 interaction on the site (about-us): .about-mission_img_wrapper grows from
// width 40% / x 35rem to width 100% / x 0 between "top bottom" and "bottom 50%", scrub 0.8s.
// Positions are measured in the start state, as ScrollTrigger does on refresh.
export function initMissionScrub(): Cleanup {
  const els = qsa(".about-mission_img_wrapper");
  if (!els.length) return () => {};
  const SCRUB = 0.8;
  const state = els.map((el) => ({ el, start: 0, end: 1, current: 0 }));
  const apply = (s: (typeof state)[number], p: number) => {
    s.el.style.width = `${40 + 60 * p}%`;
    s.el.style.transform = `translate(${35 * (1 - p)}rem, 0px)`;
  };
  const measure = () => {
    for (const s of state) {
      apply(s, 0);
      const r = s.el.getBoundingClientRect();
      const top = r.top + window.scrollY;
      s.start = top - window.innerHeight;
      s.end = top + r.height - window.innerHeight * 0.5;
      apply(s, s.current);
    }
  };
  const target = (s: (typeof state)[number]) =>
    Math.min(1, Math.max(0, (window.scrollY - s.start) / Math.max(1, s.end - s.start)));
  measure();
  state.forEach((s) => { s.current = target(s); apply(s, s.current); });
  let raf = 0;
  let last = performance.now();
  const tick = (now: number) => {
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    const k = 1 - Math.exp((-dt * 4) / SCRUB); // reaches ~98% of the target in SCRUB seconds
    for (const s of state) {
      const t = target(s);
      s.current = Math.abs(t - s.current) < 0.0005 ? t : s.current + (t - s.current) * k;
      apply(s, s.current);
    }
    raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);
  const offR = on(window, "resize", measure);
  return () => {
    cancelAnimationFrame(raf);
    offR();
    els.forEach((el) => { el.style.width = ""; el.style.transform = ""; });
  };
}

/* ------------------------------------------------------------------- forms */
// Webflow forms post to Webflow's backend, which a local clone cannot use: show the
// built-in success state after native validation instead.
export function initForms(): Cleanup {
  const offs: Cleanup[] = [];
  for (const form of qsa<HTMLFormElement>(".w-form form")) {
    if (form.id === "quiz-form") continue;
    offs.push(on(form, "submit", (e) => {
      e.preventDefault();
      const wrap = form.closest(".w-form");
      form.style.display = "none";
      const done = wrap?.querySelector<HTMLElement>(".w-form-done");
      if (done) done.style.display = "block";
    }));
  }
  for (const form of qsa<HTMLFormElement>("form[fs-list-element='filters']")) {
    offs.push(on(form, "submit", (e) => e.preventDefault()));
  }
  return () => offs.forEach((f) => f());
}

/** Webflow custom radios/checkboxes mirror the native input state with w--redirected-* classes. */
export function initCustomInputs(): Cleanup {
  const visual = (input: HTMLInputElement) =>
    input.parentElement?.querySelector<HTMLElement>(".w-radio-input, .w-checkbox-input") ?? null;
  const sync = () => {
    for (const input of qsa<HTMLInputElement>(".w-radio input, .w-checkbox input")) {
      visual(input)?.classList.toggle("w--redirected-checked", input.checked);
    }
  };
  sync();
  const offs = [
    on(document, "change", sync),
    on(document, "reset", () => setTimeout(sync)),
    on(document, "focusin", (e) => {
      const t = e.target as HTMLInputElement;
      if (t.matches?.(".w-radio input, .w-checkbox input")) visual(t)?.classList.add("w--redirected-focus");
    }),
    on(document, "focusout", (e) => {
      const t = e.target as HTMLInputElement;
      if (t.matches?.(".w-radio input, .w-checkbox input")) visual(t)?.classList.remove("w--redirected-focus");
    }),
  ];
  return () => offs.forEach((f) => f());
}

/** Webflow marks links to the current page with w--current. */
export function markCurrentLinks(pathname: string): Cleanup {
  const links = qsa<HTMLAnchorElement>(".navbar a[href], .footer a[href]").filter(
    (a) => a.getAttribute("href") === pathname,
  );
  links.forEach((a) => { a.classList.add("w--current"); a.setAttribute("aria-current", "page"); });
  return () => links.forEach((a) => { a.classList.remove("w--current"); a.removeAttribute("aria-current"); });
}
