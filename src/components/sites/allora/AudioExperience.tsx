"use client";

// Background music: first-visit intro overlay, fixed mini-player and a returning-visitor toast.
// Lives in the root layout, so the music keeps playing across client-side navigation.
// Audio only ever starts from a click (never autoplay).
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Arrow16, Logo } from "./ui";

const KEY = "allora-music"; // "on" | "off"
const SRC = "/audio/background.mp3";
const VOLUME = 0.35;

/** Runs in <head>: flags a first visit before paint, so the intro shows without a flash. */
export const INTRO_SCRIPT = `(function(){var d=document.documentElement;try{if(!localStorage.getItem("${KEY}"))d.setAttribute("data-intro","")}catch(e){d.setAttribute("data-intro","")}})();`;

function save(v: "on" | "off") {
  try {
    localStorage.setItem(KEY, v);
  } catch {
    /* private mode: ignore */
  }
}

export function AudioExperience() {
  const pathname = usePathname();
  const isFnns = pathname?.startsWith("/fnns") ?? false;
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRef = useRef<number>(0);
  const hiddenPause = useRef(false);

  const [introOpen, setIntroOpen] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [nudge, setNudge] = useState(false);
  const [toast, setToast] = useState(false);

  const getAudio = () => {
    if (!audioRef.current) {
      const a = new Audio(SRC);
      a.loop = true;
      a.preload = "auto";
      a.volume = 0;
      audioRef.current = a;
    }
    return audioRef.current;
  };

  const fade = useCallback((to: number, ms: number, done?: () => void) => {
    const a = audioRef.current;
    if (!a) return;
    cancelAnimationFrame(fadeRef.current);
    const from = a.volume;
    const start = performance.now();
    const step = (t: number) => {
      const k = Math.min(1, (t - start) / ms);
      a.volume = Math.max(0, Math.min(1, from + (to - from) * k));
      if (k < 1) fadeRef.current = requestAnimationFrame(step);
      else done?.();
    };
    fadeRef.current = requestAnimationFrame(step);
  }, []);

  const play = useCallback(() => {
    const a = getAudio();
    a.volume = 0;
    a.play()
      .then(() => {
        setPlaying(true);
        fade(VOLUME, 2000);
      })
      .catch((err: unknown) => {
        console.warn("[allora-music] play() falhou:", err);
        setPlaying(false);
      });
  }, [fade]);

  const stop = useCallback(() => {
    const a = audioRef.current;
    if (!a) return;
    setPlaying(false);
    fade(0, 400, () => a.pause());
  }, [fade]);

  // First visit or returning visitor?
  useEffect(() => {
    // First visit: the intro overlay asks (CSS hides it without data-intro).
    if (document.documentElement.hasAttribute("data-intro")) return;

    let wanted = false;
    try {
      wanted = localStorage.getItem(KEY) === "on";
    } catch {
      /* private mode: treat as not chosen */
    }

    // Music was left on: browsers block autoplay after a reload, so resume on the first click or key.
    if (wanted) {
      const events = ["click", "keydown"] as const;
      const off = () => events.forEach((e) => document.removeEventListener(e, resume, true));
      const resume = (ev: Event) => {
        off();
        // The music button handles its own click.
        if (ev.target instanceof Element && ev.target.closest(".music-player")) return;
        play();
      };
      events.forEach((e) => document.addEventListener(e, resume, true));
      return off;
    }

    const show = window.setTimeout(() => setToast(true), 900);
    const hide = window.setTimeout(() => setToast(false), 900 + 4500);
    return () => {
      window.clearTimeout(show);
      window.clearTimeout(hide);
    };
  }, [play]);

  // Pause while the tab is hidden, resume when it comes back.
  useEffect(() => {
    const onVis = () => {
      const a = audioRef.current;
      if (!a) return;
      if (document.hidden && !a.paused) {
        hiddenPause.current = true;
        a.pause();
      } else if (!document.hidden && hiddenPause.current) {
        hiddenPause.current = false;
        a.play().catch(() => setPlaying(false));
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => () => {
    cancelAnimationFrame(fadeRef.current);
    audioRef.current?.pause();
  }, []);

  const closeIntro = () => {
    document.documentElement.removeAttribute("data-intro");
    setIntroOpen(false);
  };

  const enterWithSound = () => {
    save("on");
    play();
    closeIntro();
  };

  const enterSilent = () => {
    save("off");
    closeIntro();
    setNudge(true);
    window.setTimeout(() => setNudge(false), 6000);
  };

  const toggle = () => {
    setNudge(false);
    setToast(false);
    if (playing) {
      save("off");
      stop();
    } else {
      save("on");
      play();
    }
  };

  const label = playing ? "Música ligada" : "Música desligada";

  return (
    <>
      {introOpen ? (
        <div className="intro-overlay" role="dialog" aria-modal="true" aria-label="Bem-vindo à ALLORA" data-lenis-prevent="">
          <div className="intro-card">
            {isFnns ? (
              <img src="/img/fnns-logo.png" alt="FNNS — Fórum Nacional de Negócios Sustentáveis" className="intro-logo is-fnns" />
            ) : (
              <Logo className="intro-logo" />
            )}
            <h2 className="text-size-h-xl intro-title">
              ESG que sai do discurso e <span className="text-color-brand">entra na estratégia.</span>
            </h2>
            <div className="intro-actions">
              <button type="button" className="button-filled_wrapper" onClick={enterWithSound} autoFocus>
                <div className="button-filled_icon_wrapper is-1">
                  <Arrow16 />
                </div>
                <div className="button_text">Entrar na experiência</div>
                <div className="button-filled_icon_wrapper is-2">
                  <Arrow16 />
                </div>
              </button>
              <button type="button" className="intro-silent" onClick={enterSilent}>
                Entrar sem som
              </button>
            </div>
            <p className="text-size-b-xs text-color-secondary">Recomendamos o som ligado para uma melhor experiência.</p>
          </div>
        </div>
      ) : null}

      <div className={`music-player${nudge ? " is-nudge" : ""}`}>
        <button
          type="button"
          className={`music-player_button${playing ? " is-playing" : ""}`}
          onClick={toggle}
          aria-pressed={playing}
          aria-label={playing ? "Desligar música" : "Ligar música"}
        >
          {playing ? (
            <span className="music-eq" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
            </span>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 9.5h3.2L12 5.5v13l-4.8-4H4v-5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
              <path d="m16 9.5 5 5m0-5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          )}
        </button>
        <span className="music-player_tip" role="status">
          {nudge ? "Ativar música 🎵" : label}
        </span>
      </div>

      {toast ? (
        <div className="music-toast" role="status">
          <span>🎵 Ativar música de fundo?</span>
          <div className="music-toast_actions">
            <button
              type="button"
              className="music-toast_yes"
              onClick={() => {
                setToast(false);
                save("on");
                play();
              }}
            >
              Ativar
            </button>
            <button type="button" className="music-toast_no" onClick={() => setToast(false)}>
              Não
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
