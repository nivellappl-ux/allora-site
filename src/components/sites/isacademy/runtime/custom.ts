// Ports of the site's own custom-code embeds (docs/research/isacademy/embed-scripts.js.txt).
import Swiper from "swiper";
import { Mousewheel, Navigation, Scrollbar } from "swiper/modules";
import { type Cleanup, on, qsa } from "./dom";

/* ----------------------------------------------------------------- sliders */
const SLIDERS = [
  ".slider-course_component", ".slider-reviews_component", ".slider-materials_component",
  ".slider-history_component", ".slider-bigevents_component", ".slider-events_component",
  ".slider-smallevents_component",
].join(", ");

export function initSliders(): Cleanup {
  const swipers = qsa(SLIDERS).flatMap((c): { destroy: () => void }[] => {
    const el = c.querySelector<HTMLElement>(".swiper");
    if (!el) return [];
    // Empty CMS lists render .w-dyn-empty instead of a .swiper-wrapper. Swiper 8 on the source
    // still "initialises" them: arrows disabled and the drag bar hidden (nothing to scroll).
    if (!el.querySelector(".swiper-wrapper")) {
      const arrows = qsa(".swiper-next, .swiper-prev", c);
      const bar = c.querySelector<HTMLElement>(".swiper-drag-wrapper");
      arrows.forEach((b) => b.classList.add("is-disabled"));
      if (bar) bar.style.display = "none";
      return [{
        destroy: () => {
          arrows.forEach((b) => b.classList.remove("is-disabled"));
          if (bar) bar.style.display = "";
        },
      }];
    }
    const swiper = new Swiper(el, {
      modules: [Navigation, Scrollbar, Mousewheel],
      speed: 600,
      slidesPerView: "auto",
      mousewheel: { forceToAxis: true },
      scrollbar: {
        el: c.querySelector<HTMLElement>(".swiper-drag-wrapper"),
        draggable: true,
        dragClass: "swiper-drag",
        snapOnRelease: true,
      },
      navigation: {
        nextEl: c.querySelector<HTMLElement>(".swiper-next"),
        prevEl: c.querySelector<HTMLElement>(".swiper-prev"),
        disabledClass: "is-disabled",
      },
      slideActiveClass: "is-active",
    });
    return [{ destroy: () => swiper.destroy(true, true) }];
  });
  return () => swipers.forEach((s) => s.destroy());
}

/* --------------------------------------------------------- home hero tabs */
export function initHeroTabs(): Cleanup {
  const links = qsa(".home-hero_tabs_link.is-1, .home-hero_tabs_link.is-2");
  const offs = links.map((link) => on(link, "click", () => {
    links.forEach((l) => l.classList.toggle("is-active", l === link));
  }));
  return () => offs.forEach((f) => f());
}

/* ------------------------------------------- direction cards (hover/click) */
export function initDirections(): Cleanup {
  const items = qsa(".diraction-item_wrapper");
  if (!items.length) return () => {};
  const activate = (item: HTMLElement) => items.forEach((el) => el.classList.toggle("is-active", el === item));
  items[0].classList.add("is-active");
  const offs = items.flatMap((item) => [
    on(item, "mouseenter", () => { if (window.innerWidth > 991) activate(item); }),
    on(item, "click", () => { if (window.innerWidth <= 991) activate(item); }),
  ]);
  return () => offs.forEach((f) => f());
}

/* ------------------------------------- principle accordion (auto-advance) */
export function initPrinciples(): Cleanup {
  const items = qsa(".principle-dropdown");
  if (!items.length) return () => {};
  const ACTIVE = 8000;
  const TRANSITION = 400;
  let current = 0;
  let timer = 0;
  let lineTimer = 0;

  const activate = (index: number) => {
    window.clearTimeout(timer);
    window.clearTimeout(lineTimer);
    items.forEach((item, i) => {
      item.classList.remove("is-active");
      const line = item.querySelector<HTMLElement>(".principle-dropdown_line");
      if (!line) return;
      if (i === index) {
        line.style.transition = "none";
        line.style.width = "0%";
        lineTimer = window.setTimeout(() => {
          line.style.transition = `width ${ACTIVE}ms linear`;
          line.style.width = "100%";
        }, 10);
      } else {
        line.style.transition = `width ${TRANSITION}ms ease-out`;
        line.style.width = "0%";
      }
    });
    items[index].classList.add("is-active");
    current = index;
    if (window.innerWidth >= 768) {
      timer = window.setTimeout(() => activate((current + 1) % items.length), ACTIVE);
    }
  };
  const offs = items.map((item, i) => on(item, "click", () => activate(i)));
  activate(0);
  return () => {
    offs.forEach((f) => f());
    window.clearTimeout(timer);
    window.clearTimeout(lineTimer);
  };
}

/* --------------------------------------------------- team marquee (clone) */
export function initTeamMarquee(): Cleanup {
  const marquee = document.querySelector<HTMLElement>(".global-team-marquee_wrapper");
  if (!marquee?.parentNode) return () => {};
  const clone = marquee.cloneNode(true) as HTMLElement;
  clone.setAttribute("aria-hidden", "true");
  marquee.parentNode.appendChild(clone);
  return () => clone.remove();
}

/* ------------------------------------------- course ⇄ registration links */
export function initCourseQuery(pathname: string): Cleanup {
  const queryText = document.querySelector<HTMLElement>('[data="query-text"]');
  if (pathname === "/course-registration") {
    const course = new URLSearchParams(window.location.search).get("course");
    if (course) {
      if (queryText) queryText.textContent = course;
      const input = document.querySelector<HTMLInputElement>('input[name="Course"]');
      if (input) input.value = course;
    }
    return () => {};
  }
  const text = queryText?.textContent?.trim();
  if (!pathname.startsWith("/courses/") || !text) return () => {};
  const links = qsa<HTMLAnchorElement>('a[href="/course-registration"]');
  links.forEach((a) => { a.href = `/course-registration?course=${encodeURIComponent(text)}`; });
  return () => links.forEach((a) => a.setAttribute("href", "/course-registration"));
}

/* -------------------------------------------------------------------- quiz */
export function initQuiz(): Cleanup {
  const form = document.getElementById("quiz-form") as HTMLFormElement | null;
  if (!form) return () => {};
  const blocks = qsa('[quiz="block"]', form);
  const results = qsa('[quiz="result"]');
  const submit = form.querySelector<HTMLButtonElement>('[quiz="submit"]');
  let index = 0;
  results.forEach((r) => { r.style.display = "none"; });

  const toggle = (btn: HTMLElement | null, enabled: boolean) => {
    if (!btn) return;
    (btn as HTMLButtonElement).disabled = !enabled;
    btn.style.opacity = enabled ? "1" : "0.5";
    btn.style.pointerEvents = enabled ? "auto" : "none";
  };
  const update = () => {
    const block = blocks[index];
    if (!block) return;
    const required = qsa<HTMLInputElement>("input[required], select[required], textarea[required]", block);
    const filled = required.every((input) =>
      input.type === "checkbox" || input.type === "radio"
        ? block.querySelector(`input[name="${CSS.escape(input.name)}"]:checked`) !== null
        : input.value.trim() !== "");
    toggle(block.querySelector<HTMLElement>('[quiz="next"]'), filled);
    if (index === blocks.length - 1) toggle(submit, filled);
  };
  const show = (i: number) => {
    blocks.forEach((b, j) => { b.style.display = j === i ? "block" : "none"; });
    update();
  };
  const offs = [
    on(form, "input", (e) => { if ((e.target as Element).closest('[quiz="block"]')) update(); }),
    on(form, "change", (e) => { if ((e.target as Element).closest('[quiz="block"]')) update(); }),
    on(form, "click", (e) => {
      const t = e.target as Element;
      if (t.closest('[quiz="next"]')) { e.preventDefault(); if (index < blocks.length - 1) show(++index); }
      if (t.closest('[quiz="back"]')) { e.preventDefault(); if (index > 0) show(--index); }
    }),
    on(form, "submit", (e) => {
      e.preventDefault();
      let score = 0;
      qsa<HTMLInputElement>('input[type="radio"]:checked[data-score]', form).forEach((r) => {
        const n = parseInt(r.dataset.score || "", 10);
        if (!Number.isNaN(n)) score += n;
      });
      const match = results.find((r) => {
        const [min, max] = (r.dataset.score || "").split("-").map((n) => parseInt(n.trim(), 10));
        return !Number.isNaN(min) && !Number.isNaN(max) && score >= min && score <= max;
      });
      if (match) {
        match.style.display = "block";
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }),
  ];
  show(index);
  return () => offs.forEach((f) => f());
}

/* ---------------------------------- materials filter + pagination (Finsweet) */
const PAGE_SIZE = 9; // Webflow collection list page size on /materials

export function initListFilter(): Cleanup {
  const list = document.querySelector<HTMLElement>('[fs-list-element="list"]');
  const filters = document.querySelector<HTMLFormElement>('[fs-list-element="filters"]');
  if (!list || !filters) return () => {};
  const items = Array.from(list.children) as HTMLElement[];
  const empty = document.querySelector<HTMLElement>('[fs-list-element="empty"]');
  const template = document.querySelector<HTMLElement>('[fs-list-element="page-button"]');
  const buttonWrap = template?.parentElement ?? null;
  const pageCount = document.querySelector<HTMLElement>(".w-page-count");
  template?.remove();
  let page = 1;

  const render = () => {
    const value = filters.querySelector<HTMLInputElement>("input:checked")?.getAttribute("fs-list-value") ?? "";
    const matches = items.filter((it) =>
      !value || it.querySelector('[fs-list-field="tag"]')?.textContent?.trim() === value);
    const pages = Math.max(1, Math.ceil(matches.length / PAGE_SIZE));
    page = Math.min(page, pages);
    items.forEach((it) => it.classList.add("is-fs-hidden"));
    matches.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE).forEach((it) => it.classList.remove("is-fs-hidden"));
    empty?.classList.toggle("is-fs-visible", matches.length === 0);
    if (pageCount) pageCount.textContent = `${page} / ${pages}`;
    if (buttonWrap && template) {
      buttonWrap.replaceChildren();
      if (matches.length > 0) {
        for (let i = 1; i <= pages; i++) {
          const b = template.cloneNode(true) as HTMLElement;
          const label = b.querySelector("div") ?? b;
          label.textContent = String(i);
          b.classList.toggle("w--current", i === page);
          b.setAttribute("aria-current", i === page ? "page" : "false");
          b.addEventListener("click", () => { page = i; render(); list.scrollIntoView({ behavior: "smooth", block: "start" }); });
          buttonWrap.appendChild(b);
        }
      }
    }
  };
  const offs = [
    on(filters, "change", () => { page = 1; render(); }),
    on(document, "click", (e) => {
      if (!(e.target as Element).closest('[fs-list-element="clear"]')) return;
      e.preventDefault();
      const all = filters.querySelector<HTMLInputElement>('input[fs-list-value=""]');
      if (all) all.checked = true;
      page = 1;
      render();
    }),
  ];
  render();
  return () => {
    offs.forEach((f) => f());
    items.forEach((it) => it.classList.remove("is-fs-hidden"));
    if (buttonWrap && template) buttonWrap.replaceChildren(template);
  };
}
