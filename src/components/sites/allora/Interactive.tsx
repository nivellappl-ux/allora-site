"use client";

// Small client behaviours for the new pages: scroll reveal, edition tabs and the gallery lightbox.
import { useEffect, useState, type ReactNode } from "react";

/** Adds .is-in to every [data-reveal] element when it scrolls into view. */
export function RevealOnScroll() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((e) => e.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("is-in");
            io.unobserve(en.target);
          }
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.15 },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
  return null;
}

export function EditionTabs({ tabs }: { tabs: { id: string; label: string; content: ReactNode }[] }) {
  const [active, setActive] = useState(tabs[tabs.length - 2]?.id ?? tabs[0].id);
  return (
    <div className="edition-tabs">
      <div className="edition-tabs_menu" role="tablist" aria-label="Edições do FNNS">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={active === t.id}
            aria-controls={`panel-${t.id}`}
            className={`edition-tabs_link${active === t.id ? " is-active" : ""}`}
            onClick={() => setActive(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>
      {tabs.map((t) => (
        <div
          key={t.id}
          role="tabpanel"
          id={`panel-${t.id}`}
          aria-labelledby={`tab-${t.id}`}
          hidden={active !== t.id}
          className="edition-tabs_panel"
        >
          {t.content}
        </div>
      ))}
    </div>
  );
}

type Photo = { src: string; alt: string };

export function GalleryLightbox({ groups }: { groups: { label: string; photos: Photo[] }[] }) {
  const all = groups.flatMap((g) => g.photos);
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? i : (i + 1) % all.length));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? i : (i - 1 + all.length) % all.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, all.length]);

  const offsets = groups.map((_, gi) => groups.slice(0, gi).reduce((n, g) => n + g.photos.length, 0));
  return (
    <>
      {groups.map((g, gi) => (
        <div className="fnns-photos" key={g.label}>
          <div className="text-size-t-s text-color-brand margin-b-16">{g.label}</div>
          <div className="fnns-photos_grid">
            {g.photos.map((p, pi) => {
              const i = offsets[gi] + pi;
              return (
                <button type="button" className="fnns-photos_item" key={p.src} onClick={() => setOpen(i)} aria-label={`Ampliar: ${p.alt}`}>
                  <img src={p.src} alt={p.alt} loading="lazy" className="image-cover" />
                </button>
              );
            })}
            {g.photos.length < 3
              ? Array.from({ length: 3 - g.photos.length }, (_, k) => (
                  <div className="fnns-photos_item is-empty" key={`empty-${k}`}>
                    <span>Fotografia em breve</span>
                  </div>
                ))
              : null}
          </div>
        </div>
      ))}
      {open !== null ? (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={all[open].alt} onClick={() => setOpen(null)} data-lenis-prevent="">
          <img src={all[open].src} alt={all[open].alt} onClick={(e) => e.stopPropagation()} />
          <p className="lightbox_caption">{all[open].alt}</p>
          <button type="button" className="lightbox_close" onClick={() => setOpen(null)} aria-label="Fechar">
            ×
          </button>
          {all.length > 1 ? (
            <>
              <button
                type="button"
                className="lightbox_nav is-prev"
                aria-label="Anterior"
                onClick={(e) => {
                  e.stopPropagation();
                  setOpen((open - 1 + all.length) % all.length);
                }}
              >
                ‹
              </button>
              <button
                type="button"
                className="lightbox_nav is-next"
                aria-label="Seguinte"
                onClick={(e) => {
                  e.stopPropagation();
                  setOpen((open + 1) % all.length);
                }}
              >
                ›
              </button>
            </>
          ) : null}
        </div>
      ) : null}
    </>
  );
}
