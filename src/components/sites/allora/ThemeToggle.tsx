"use client";

// White/black background switch. The choice is saved and applied before paint by the
// inline script in the root layout (see THEME_SCRIPT), so there is no flash.

export const THEME_KEY = "allora-theme";

// Dark by default; white only when the visitor chose it before.
export const THEME_SCRIPT = `(function(){var t=null;try{t=localStorage.getItem("${THEME_KEY}")}catch(e){}document.documentElement.setAttribute("data-theme",t==="light"?"light":"dark")})();`;

function toggleTheme() {
  const root = document.documentElement;
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  try {
    localStorage.setItem(THEME_KEY, next);
  } catch {
    /* storage unavailable: the switch still works for this visit */
  }
}

function Sun() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="12" cy="12" r="4.5" stroke="currentcolor" strokeWidth="1.8" />
      <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" stroke="currentcolor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function Moon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" stroke="currentcolor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

const WHITE = "w-variant-b6da25fe-0fc4-fb58-7b79-18ed5f337296";

/** Same look as the design's white pill button; shows the mode you switch to. */
export function ThemeToggle() {
  return (
    <button
      data-wf--button-filled-arrow--variant="white"
      type="button"
      className={`button-filled_wrapper ${WHITE} theme-toggle`}
      onClick={toggleTheme}
      aria-label="Alternar entre fundo branco e fundo preto"
    >
      <div className="button-filled_icon_wrapper is-1">
        <div className="icon is-16x16">
          <span className="theme-light-only"><Moon /></span>
          <span className="theme-dark-only"><Sun /></span>
        </div>
      </div>
      <div className={`button_text ${WHITE}`}>
        <span className="theme-light-only">Fundo preto</span>
        <span className="theme-dark-only">Fundo branco</span>
      </div>
      <div className="button-filled_icon_wrapper is-2">
        <div className="icon is-16x16">
          <span className="theme-light-only"><Moon /></span>
          <span className="theme-dark-only"><Sun /></span>
        </div>
      </div>
    </button>
  );
}

/** Compact round switch shown in the mobile navbar, next to the menu button. */
export function ThemeToggleIcon() {
  return (
    <button type="button" className="theme-toggle-icon" onClick={toggleTheme} aria-label="Alternar entre fundo branco e fundo preto">
      <span className="theme-light-only"><Moon /></span>
      <span className="theme-dark-only"><Sun /></span>
    </button>
  );
}
