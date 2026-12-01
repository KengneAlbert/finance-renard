"use client";
import { useEffect } from "react";
import {
  CHARIOW_URL, COUNTRY_COOKIE, EUR_COUNTRIES, FCFA_COUNTRIES, FCFA_TIMEZONES, SWINMO_COUNTRIES, SWINMO_TIMEZONES, SWINMO_URL,
} from "@/lib/data";

const visitorCountry = () => document.cookie.match(new RegExp(`(?:^|; )${COUNTRY_COOKIE}=([A-Z]{2})`))?.[1];
const visitorZone = () => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch { return ""; } };

/* Devise d'affichage : FCFA dans les zones UEMOA et CEMAC, euros en Europe, dollars ailleurs. */
function pickCurrency(): "fcfa" | "eur" | "usd" {
  const cc = visitorCountry();
  if (cc) return FCFA_COUNTRIES.includes(cc) ? "fcfa" : EUR_COUNTRIES.includes(cc) ? "eur" : "usd";
  const tz = visitorZone();
  if (!tz || FCFA_TIMEZONES.includes(tz)) return "fcfa";
  return tz.startsWith("Europe/") ? "eur" : "usd";
}

/* Choisit la plateforme de paiement : pays vu par l'hébergeur (cookie posé par middleware.ts), sinon fuseau horaire. */
function pickCheckout(): "swinmo" | "chariow" {
  const cc = visitorCountry();
  if (cc) return SWINMO_COUNTRIES.includes(cc) ? "swinmo" : "chariow";
  try {
    return SWINMO_TIMEZONES.includes(Intl.DateTimeFormat().resolvedOptions().timeZone) ? "swinmo" : "chariow";
  } catch {
    return "swinmo";
  }
}

/* Toutes les interactions de la page, sans dépendance :
   apparition au scroll, compteurs, texte qui s'éclaire, barre de progression,
   inclinaison 3D du livre, boutons magnétiques, barre d'achat flottante. */
export default function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-js", "");

    const pay = pickCheckout();
    root.setAttribute("data-pay", pay);
    root.setAttribute("data-cur", pickCurrency());
    document.querySelectorAll<HTMLAnchorElement>("a[data-checkout]").forEach((a) => {
      a.href = pay === "swinmo" ? SWINMO_URL : CHARIOW_URL;
    });
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const off: (() => void)[] = [];
    const $$ = <T extends HTMLElement>(s: string) => Array.from(document.querySelectorAll<T>(s));

    const reveals = $$("[data-reveal]");
    const counts = $$("[data-count]");

    if (reduce || !("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.setAttribute("data-in", ""));
      $$("[data-words] span").forEach((s) => s.classList.add("on"));
    } else {
      const io = new IntersectionObserver(
        (entries) => entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.setAttribute("data-in", "");
          io.unobserve(e.target);
        }),
        { rootMargin: "0px 0px -8% 0px" }
      );
      reveals.forEach((el) => io.observe(el));

      const cio = new IntersectionObserver(
        (entries) => entries.forEach((e) => {
          if (!e.isIntersecting) return;
          cio.unobserve(e.target);
          const el = e.target as HTMLElement;
          const end = Number(el.dataset.count) || 0;
          const t0 = performance.now();
          const dur = 1400;
          const tick = (t: number) => {
            const p = Math.min(1, (t - t0) / dur);
            el.textContent = String(Math.round(end * (1 - Math.pow(1 - p, 4))));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }),
        { threshold: 0.6 }
      );
      counts.forEach((el) => cio.observe(el));
      off.push(() => { io.disconnect(); cio.disconnect(); });
    }

    const bar = document.querySelector<HTMLElement>("[data-progress]");
    const head = document.querySelector<HTMLElement>("[data-head]");
    const dock = document.querySelector<HTMLElement>("[data-dock]");
    const hero = document.querySelector<HTMLElement>("[data-hero]");
    const offer = document.getElementById("acheter");
    const foot = document.querySelector<HTMLElement>("footer");
    const blocks = $$("[data-words]").map((el) => ({ el, spans: Array.from(el.querySelectorAll("span")) }));

    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY, vh = window.innerHeight;
      const max = root.scrollHeight - vh;
      if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
      head?.classList.toggle("scrolled", y > 24);
      if (dock) {
        const past = hero ? hero.getBoundingClientRect().bottom < vh * 0.35 : y > vh;
        const r = offer?.getBoundingClientRect();
        const atOffer = r ? r.top < vh * 0.8 && r.bottom > vh * 0.2 : false;
        const atFoot = foot ? foot.getBoundingClientRect().top < vh * 0.85 : false;
        dock.classList.toggle("show", past && !atOffer && !atFoot);
      }
      if (!reduce) {
        for (const b of blocks) {
          const r = b.el.getBoundingClientRect();
          const p = Math.max(0, Math.min(1, (vh * 0.9 - r.top) / (r.height + vh * 0.4)));
          const n = Math.round(p * b.spans.length);
          b.spans.forEach((s, i) => s.classList.toggle("on", i < n));
        }
      }
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    off.push(() => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); });

    if (!reduce && matchMedia("(hover: hover) and (pointer: fine)").matches) {
      const bind = (el: HTMLElement, move: (px: number, py: number) => void, reset: () => void) => {
        const onMove = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          move((e.clientX - r.left) / r.width - 0.5, (e.clientY - r.top) / r.height - 0.5);
        };
        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerleave", reset);
        off.push(() => { el.removeEventListener("pointermove", onMove); el.removeEventListener("pointerleave", reset); });
      };
      $$("[data-tilt]").forEach((el) => bind(el,
        (px, py) => { el.style.setProperty("--ry", `${px * 16}deg`); el.style.setProperty("--rx", `${-py * 12}deg`); },
        () => { el.style.setProperty("--ry", "0deg"); el.style.setProperty("--rx", "0deg"); }
      ));
      $$("[data-magnetic]").forEach((el) => bind(el,
        (px, py) => { el.style.setProperty("--mx", `${px * 12}px`); el.style.setProperty("--my", `${py * 10}px`); },
        () => { el.style.setProperty("--mx", "0px"); el.style.setProperty("--my", "0px"); }
      ));
    }

    return () => off.forEach((f) => f());
  }, []);

  return null;
}
