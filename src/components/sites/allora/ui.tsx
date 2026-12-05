// Shared building blocks that reproduce the cloned design's Webflow components.
import Link from "next/link";
import type { ReactNode } from "react";

export const A = "/sites/allora";

export function Arrow16({ color = "currentcolor" }: { color?: string }) {
  return (
    <div className="icon is-16x16 w-embed">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 7.5L13 7.5M13 7.5L8.52541 12M13 7.5L8.52541 3" stroke={color} strokeWidth="1.2" />
      </svg>
    </div>
  );
}

export function Plus24({ color = "currentcolor" }: { color?: string }) {
  return (
    <div className="icon is-24x24 w-embed">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4.92893 12.0711L19 12.1421M12 5L12.0711 19.0711" stroke={color} strokeWidth="2" />
      </svg>
    </div>
  );
}

export function Chevron24() {
  return (
    <div className="icon is-24x24 w-embed">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M17 10L12 14L7 10" stroke="currentcolor" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

export function Caret12() {
  return (
    <div className="icon is-12x12 w-embed">
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M5.5585 10.2179L1 5H10.117L5.5585 10.2179Z" fill="currentcolor" />
      </svg>
    </div>
  );
}

function ButtonLink({ href }: { href: string }) {
  if (href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return <a href={href} target="_blank" rel="noreferrer" className="button-link w-inline-block" />;
  }
  return <Link href={href} className="button-link w-inline-block" />;
}

const WHITE = "w-variant-b6da25fe-0fc4-fb58-7b79-18ed5f337296";
const NO_ARROW = "w-variant-55a3a541-124c-e65a-4fd9-5fb46cb19e9e";
const BORDER_BOTTOM = "w-variant-3f740ae1-65ea-064e-6f85-78f6db41b58a";

/** Filled pill button with the sliding arrow (variants: base = brand, white). */
export function ButtonFilled({
  href,
  children,
  white = false,
  type = "button",
}: {
  href?: string;
  children: ReactNode;
  white?: boolean;
  type?: "button" | "submit";
}) {
  return (
    <button
      data-wf--button-filled-arrow--variant={white ? "white" : "base"}
      type={type}
      className={`button-filled_wrapper${white ? ` ${WHITE}` : ""}`}
    >
      <div className="button-filled_icon_wrapper is-1">
        <Arrow16 />
      </div>
      <div className={`button_text${white ? ` ${WHITE}` : ""}`}>{children}</div>
      <div className="button-filled_icon_wrapper is-2">
        <Arrow16 />
      </div>
      {href ? <ButtonLink href={href} /> : null}
    </button>
  );
}

/** Small filled button used inside cards. */
export function ButtonFilledSmall({ href, children }: { href: string; children: ReactNode }) {
  return (
    <button data-wf--button-filled-s-arrow--variant="base" type="button" className="button-filled-s_wrapper">
      <div className="button-filled-s_icon_wrapper is-1">
        <div className="w-embed" />
        <Arrow16 />
      </div>
      <div className="button_text">{children}</div>
      <div className="button-filled-s_icon_wrapper is-2">
        <Arrow16 />
      </div>
      <ButtonLink href={href} />
    </button>
  );
}

/** Outline pill button (variants: base, no-arrow, border-bottom). */
export function ButtonOutline({
  href,
  children,
  variant = "base",
}: {
  href: string;
  children: ReactNode;
  variant?: "base" | "no-arrow" | "border-bottom";
}) {
  const v = variant === "no-arrow" ? NO_ARROW : variant === "border-bottom" ? BORDER_BOTTOM : "";
  return (
    <button
      data-wf--button-outline--variant={variant}
      type="button"
      className={`button-outline_wrapper${variant === "border-bottom" ? ` ${v}` : ""}`}
    >
      <div className={`button-outline_icon_wrapper${variant === "no-arrow" ? ` ${v}` : ""} is-1${variant === "border-bottom" ? ` ${v}` : ""}`}>
        <Arrow16 />
      </div>
      <div className={`button-outline_text${variant === "no-arrow" ? ` ${v}` : ""}`}>{children}</div>
      <div className={`button-outline_icon_wrapper${variant === "no-arrow" ? ` ${v}` : ""} is-2`}>
        <Arrow16 />
      </div>
      <ButtonLink href={href} />
    </button>
  );
}

/** The small "● label" tag above section headings. */
export function Tag({ children, white = false }: { children: ReactNode; white?: boolean }) {
  const tag = (
    <div className="hflex is-tag">
      <div className="dot-6 is-green" />
      <div className="text-size-t-s text-color-brand">{children}</div>
    </div>
  );
  return white ? <div className="tag-white">{tag}</div> : tag;
}

export function Breadcrumb({ href, label, className = "hero-navigation" }: { href: string; label: string; className?: string }) {
  return (
    <div className={className}>
      <Link href="/" className="text-size-t-s text-color-secondary">
        Início
      </Link>
      <div className="icon is-14x14 w-embed">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M3.648 10.604V9.62L9.132 7.256V7.856L3.648 5.492V4.508L9.564 7.088V8.024L3.648 10.604Z" fill="currentcolor" />
        </svg>
      </div>
      <Link href={href} aria-current="page" className="text-size-t-s w--current">
        {label}
      </Link>
    </div>
  );
}

export function SliderButtons({ gray = false }: { gray?: boolean }) {
  const cls = `slider-button${gray ? " is-gray" : ""}`;
  return (
    <div className="slider-button-wrapper">
      <button type="button" className={`${cls} swiper-prev`} aria-label="Anterior">
        <div className="icon is-12x12 w-embed">
          <svg width="13" height="12" viewBox="0 0 13 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M11.0576 6.5L1.05762 6.5M1.05762 6.5L5.53221 11M1.05762 6.5L5.53221 2" stroke="currentcolor" strokeWidth="1.5" />
          </svg>
        </div>
      </button>
      <button type="button" className={`${cls} swiper-next`} aria-label="Seguinte">
        <div className="icon is-12x12 w-embed">
          <svg width="13" height="12" viewBox="0 0 13 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 6.5L11 6.5M11 6.5L6.52541 11M11 6.5L6.52541 2" stroke="currentcolor" strokeWidth="1.5" />
          </svg>
        </div>
      </button>
    </div>
  );
}

export function DragBar({ materials = false }: { materials?: boolean }) {
  return (
    <div className={`swiper-drag-wrapper${materials ? " is-materials" : ""}`}>
      <div className="swiper-drag" />
    </div>
  );
}

/** Allora wordmark that swaps to the white version in dark mode. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <>
      <img src={`${A}/logo-allora.webp`} alt="ALLORA" className={`${className} theme-light-only`} />
      <img src={`${A}/logo-allora-branco.webp`} alt="ALLORA" className={`${className} theme-dark-only`} />
    </>
  );
}

/** Allora circle icon that swaps to the white version in dark mode. */
export function Icon({ className = "" }: { className?: string }) {
  return (
    <>
      <img src={`${A}/icone-allora.png`} alt="" className={`${className} theme-light-only`} />
      <img src={`${A}/icone-allora-branco.png`} alt="" className={`${className} theme-dark-only`} />
    </>
  );
}

/** Image slot waiting for a real photograph (keeps the layout's proportions). */
export function ImagePlaceholder({ label = "Imagem em breve", className = "" }: { label?: string; className?: string }) {
  return (
    <div className={`img-placeholder ${className}`} role="img" aria-label={label}>
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <path d="M8 32c0-13 8.4-22.8 24-24 0 15.6-9.6 24-24 24Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M8 32 22.4 17.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
      <span>{label}</span>
    </div>
  );
}
