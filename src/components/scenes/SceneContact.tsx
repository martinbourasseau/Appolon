import Image from "next/image";
import type { Scene } from "@/content/scenes";
import { site } from "@/content/site";
import { ChapterOpener } from "@/components/scene-kit/ChapterOpener";
import { SceneDecor } from "@/components/scene-kit/SceneLayer";
import { Frieze } from "@/components/scene-kit/Frieze";

/**
 * SCÈNE VII — Le contact.
 * Rien n'est simulé : chaque canal n'apparaît que s'il est renseigné
 * dans content/site.ts. Le formulaire est celui du Groupe Bourasseau.
 */
export function SceneContact({ scene }: { scene: Scene }) {
  const { email, bookingUrl, formUrl } = site.contact;
  return (
    <section id={scene.id} className="scene scene--aube scene--final" data-scene aria-label={scene.nav}>
      <ChapterOpener scene={scene} />
      <div className="scene__body contact">
        <Frieze />
        <SceneDecor items={scene.decor} />
        <div className="contact__lyre" data-depth="-0.12">
          <Image src="/matieres/lyre.webp" alt="" width={442} height={602} />
        </div>
        <div className="contact__copy" data-reveal="stagger">
          {scene.lead ? <p className="contact__lead">{scene.lead}</p> : null}
          <p className="contact__note">
            Six questions courtes, trois à cinq minutes. Le formulaire est celui du Groupe Bourasseau, dont Apollon fait partie.
          </p>
          <div className="contact__actions">
            {email ? (
              <a className="btn btn--or" href={`mailto:${email}`}>
                Écrire à {email}
              </a>
            ) : null}
            {bookingUrl ? (
              <a className="btn" href={bookingUrl} target="_blank" rel="noopener">
                Réserver un échange
              </a>
            ) : null}
            {formUrl ? (
              <a className="btn btn--or" href={formUrl} target="_blank" rel="noopener">
                Décrire mon projet
                <span className="sr-only"> (formulaire du Groupe Bourasseau, nouvel onglet)</span>
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
