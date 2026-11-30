"use client";

import { useEffect, useRef } from "react";
import { scenes } from "@/content/scenes";

/** Ce que l'on trouve dans chaque chapitre, en quelques mots */
const HINTS: Record<string, string> = {
  apparition: "Le studio",
  concevoir: "Direction artistique et maquettes",
  ingenierie: "Développement et performance",
  outils: "Les technologies employées",
  realisations: "Athéna, Groupe Bourasseau, Hermès",
  "sur-mesure": "La méthode, en cinq temps",
  contact: "Parler de votre projet",
};

/**
 * Sommaire des sept chapitres.
 *  - « cadre » : pendant la scène I, un cartouche dessiné au trait (cadre fin,
 *    tesselles d'angle, tracés de construction) qui présente le site et ses
 *    chapitres, à la manière du sommaire de Shopify Editions Winter ’26.
 *  - « veille » : fin de la scène I (passage par le feu) : il s'efface.
 *  - « rail » : ensuite, un rail vertical à gauche, chapitre actif marqué.
 *  - Mobile : le cadre se pose en bas d'écran dès le premier défilement,
 *    puis une pastille « II / VII · … » ouvre la liste complète.
 * L'état est porté par des attributs DOM (aucun rendu React au défilement).
 */
export function Sommaire() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = ref.current;
    if (!nav) return;
    const root = document.documentElement;
    const links = Array.from(nav.querySelectorAll<HTMLAnchorElement>("[data-scene-link]"));
    const chip = nav.querySelector<HTMLElement>("[data-chip-label]");
    const hero = document.getElementById("apparition");
    const mobile = window.matchMedia("(max-width: 768px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let active = "apparition";

    const setActive = (id: string) => {
      active = id;
      const index = scenes.findIndex((s) => s.id === id);
      links.forEach((a) => {
        if (a.dataset.sceneLink === id) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
      if (chip && index >= 0) chip.textContent = `${scenes[index].numeral} / VII · ${scenes[index].nav}`;
      update();
    };

    // mode selon la position dans la scène I
    const update = () => {
      let mode = "rail";
      if (active === "apparition" && hero) {
        const span = Math.max(1, hero.offsetHeight - window.innerHeight);
        const p = Math.min(1, Math.max(0, window.scrollY / span));
        const start = mobile.matches && !reduced.matches ? 0.03 : -1;
        mode = p > 0.55 ? "veille" : p > start ? "cadre" : "attente";
      }
      if (nav.dataset.mode !== mode) {
        nav.dataset.mode = mode;
        if (mode !== "rail") nav.removeAttribute("data-open");
      }
      // sur mobile, la statue remonte pour laisser la place au cadre
      root.toggleAttribute("data-cadre", mode === "cadre" && mobile.matches);
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      // un chapitre devient actif quand il traverse le milieu de l'écran
      { rootMargin: "-50% 0px -50% 0px" },
    );
    scenes
      .map((s) => document.getElementById(s.id))
      .forEach((s) => s && io.observe(s));

    // le cadre se dessine une fois l'ouverture (mosaïque) terminée
    const drawWhenReady = () => {
      const i = root.dataset.intro;
      if (!i || i === "reveal") nav.dataset.drawn = "1";
    };
    const mo = new MutationObserver(drawWhenReady);
    mo.observe(root, { attributes: true, attributeFilter: ["data-intro"] });
    drawWhenReady();

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      io.disconnect();
      mo.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      root.removeAttribute("data-cadre");
    };
  }, []);

  const close = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const nav = ref.current;
    nav?.removeAttribute("data-open");
    // retour visuel au clic : la ligne choisie s'allume un instant
    const a = e.currentTarget;
    a.dataset.pressed = "1";
    window.setTimeout(() => delete a.dataset.pressed, 700);
  };

  return (
    <nav ref={ref} className="sommaire" data-mode="cadre" aria-label="Sommaire">
      <button
        type="button"
        className="sommaire__chip"
        aria-label="Ouvrir le sommaire"
        onClick={() => {
          const n = ref.current;
          if (!n) return;
          if (n.hasAttribute("data-open")) n.removeAttribute("data-open");
          else n.setAttribute("data-open", "");
        }}
      >
        <span data-chip-label>I / VII · L&apos;apparition</span>
      </button>

      <div className="sommaire__cadre">
        {/* le trait du cadre : quatre filets qui se tracent, un filet intérieur, quatre tesselles d'angle */}
        <span className="cadre__filet cadre__filet--t" aria-hidden="true" />
        <span className="cadre__filet cadre__filet--r" aria-hidden="true" />
        <span className="cadre__filet cadre__filet--b" aria-hidden="true" />
        <span className="cadre__filet cadre__filet--l" aria-hidden="true" />
        <span className="cadre__tess cadre__tess--tl" aria-hidden="true" />
        <span className="cadre__tess cadre__tess--tr" aria-hidden="true" />
        <span className="cadre__tess cadre__tess--bl" aria-hidden="true" />
        <span className="cadre__tess cadre__tess--br" aria-hidden="true" />
        <svg className="cadre__trace" viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <circle cx="150" cy="200" r="150" />
          <circle cx="150" cy="200" r="92.7" />
          <line x1="0" y1="0" x2="300" y2="400" />
          <line x1="300" y1="0" x2="0" y2="400" />
          <line x1="150" y1="0" x2="150" y2="400" />
          <line x1="0" y1="247.2" x2="300" y2="247.2" />
        </svg>

        <p className="sommaire__lead">
          La création web, comme un art et comme une ingénierie.
        </p>
        <p className="sommaire__intro">Sept chapitres, de l&apos;idée au site en ligne.</p>

        <ol className="sommaire__list">
          {scenes.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} data-scene-link={s.id} onClick={close}>
                <span className="sommaire__name">
                  {s.nav}
                  <span className="sommaire__hint">{HINTS[s.id]}</span>
                </span>
                <span className="sommaire__leader" aria-hidden="true" />
                <span className="sommaire__num">{s.numeral}</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}
