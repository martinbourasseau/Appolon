import Image from "next/image";
import type { Scene } from "@/content/scenes";
import { realisations } from "@/content/realisations";
import { ChapterOpener } from "@/components/scene-kit/ChapterOpener";
import { SceneDecor } from "@/components/scene-kit/SceneLayer";
import { Frieze } from "@/components/scene-kit/Frieze";

/**
 * SCÈNE V — Les réalisations.
 * Galerie horizontale (ordinateur) : la scène se fixe et les projets
 * défilent de droite à gauche au rythme du défilement vertical.
 * Chaque projet : la capture réelle du site, posée dans un cadre fin ;
 * au survol, la version téléphone glisse devant et le cadre se dore.
 */
export function SceneRealisations({ scene }: { scene: Scene }) {
  return (
    <section id={scene.id} className="scene scene--aube" data-scene aria-label={scene.nav}>
      <ChapterOpener scene={scene} />
      <div className="scene__body scene__body--flush">
        <Frieze />
        <SceneDecor items={scene.decor} />
      </div>
      <div className="gallery" data-gallery>
        <div className="gallery__stage">
          <ul className="gallery__track" data-gallery-track>
            {realisations.map((r) => (
              <li key={r.slug} className={`work work--${r.tone}`}>
                <a className="work__visual" href={r.href} target="_blank" rel="noopener" tabIndex={-1} aria-hidden="true">
                  <span className="work__frame">
                    <Image
                      className="work__shot"
                      src={r.image.src}
                      alt=""
                      width={r.image.width}
                      height={r.image.height}
                      sizes="(max-width: 768px) 92vw, 52vw"
                      quality={85}
                    />
                  </span>
                  <span className="work__phone">
                    <Image src={r.mobile.src} alt="" width={r.mobile.width} height={r.mobile.height} sizes="(max-width: 768px) 30vw, 12vw" quality={85} />
                  </span>
                </a>
                <div className="work__body">
                  <h3 className="work__title">{r.title}</h3>
                  <p className="work__summary">{r.summary}</p>
                  <p className="work__direction">{r.direction}</p>
                  <ul className="work__services" aria-label="Services réalisés">
                    {r.services.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                  <a className="work__visit" href={r.href} target="_blank" rel="noopener">
                    <span>Visiter le site</span>
                    <span className="work__domain">{r.domain}</span>
                    <span className="sr-only"> (nouvel onglet)</span>
                  </a>
                </div>
                <p className="sr-only">{r.image.alt}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
