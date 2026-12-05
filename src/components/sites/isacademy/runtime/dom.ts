// Small DOM helpers shared by the behaviour modules.

export type Cleanup = () => void;

/** Webflow "main" breakpoint: desktop is 992px and wider. */
export const isDesktop = () => window.innerWidth >= 992;

export const qsa = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(sel)) as T[];

const kebab = (s: string) => s.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase());

type StyleMap = Partial<Record<"opacity" | "transform" | "backgroundColor" | "height" | "display", string>>;

/** Apply styles, animating with a CSS transition when `ms` > 0 (mirrors Webflow IX tweens). */
export function tween(el: HTMLElement | null | undefined, styles: StyleMap, ms = 0, easing = "ease") {
  if (!el) return;
  const animated = Object.keys(styles).filter((k) => k !== "display");
  el.style.transition = ms ? animated.map((k) => `${kebab(k)} ${ms}ms ${easing}`).join(", ") : "none";
  if (!ms) void el.offsetHeight;
  Object.assign(el.style, styles);
}

/** Animate height from its current value to the content height, then release to `auto`. */
export function expand(el: HTMLElement | null, ms = 400) {
  if (!el) return;
  const from = el.getBoundingClientRect().height;
  el.style.transition = "none";
  el.style.height = "auto";
  const to = el.scrollHeight;
  el.style.height = `${from}px`;
  void el.offsetHeight;
  el.style.transition = `height ${ms}ms ease`;
  el.style.height = `${to}px`;
  // Release to `auto` when the tween ends (like Webflow's "height: AUTO" step). A timer is used
  // instead of transitionend, which does not fire when layout constraints stop the box growing.
  window.setTimeout(() => {
    if (el.style.height === `${to}px`) el.style.height = "auto";
  }, ms + 30);
}

export function collapse(el: HTMLElement | null, ms = 400) {
  if (!el) return;
  el.style.transition = "none";
  el.style.height = `${el.getBoundingClientRect().height}px`;
  void el.offsetHeight;
  el.style.transition = ms ? `height ${ms}ms ease` : "none";
  el.style.height = "0px";
}

/** addEventListener that returns its own remover. */
export function on<K extends keyof HTMLElementEventMap>(
  el: EventTarget,
  type: K | string,
  fn: (e: HTMLElementEventMap[K]) => void,
  opts?: AddEventListenerOptions,
): Cleanup {
  el.addEventListener(type, fn as EventListener, opts);
  return () => el.removeEventListener(type, fn as EventListener, opts);
}
