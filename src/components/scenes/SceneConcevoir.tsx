import Image from "next/image";
import type { Scene } from "@/content/scenes";
import { ChapterOpener } from "@/components/scene-kit/ChapterOpener";
import { SceneDecor } from "@/components/scene-kit/SceneLayer";
import { Frieze } from "@/components/scene-kit/Frieze";
import { Folios } from "@/components/scene-kit/Editorial";
import { DesktopMockup, PhoneMockup, TabletMockup } from "@/components/scene-kit/Mockups";
import { CanonLines } from "@/components/scene-kit/CanonLines";

/**
 * SCÈNE II — L'art de concevoir.
 * Après l'ouverture : la composition « atelier » — trois maquettes
 * (ordinateur, téléphone, tablette) posées à des profondeurs différentes,
 * un lys en ornement, et les tracés du canon qui relient le tout.
 * Les trois sites montrés sont des propositions fictives, dites comme telles.
 */
export function SceneConcevoir({ scene }: { scene: Scene }) {
  return (
    <section id={scene.id} className="scene scene--jour" data-scene aria-label={scene.nav}>
      <ChapterOpener scene={scene} />
      <div className="scene__body">
        <Frieze />
        <SceneDecor items={scene.decor} />

        <div className="atelier__intro" data-reveal="stagger">
          <h3 className="atelier__title">Trois écrans, trois propositions</h3>
          <p className="atelier__text">
            Un musée, une maison de céramique, un atelier d&apos;architecture : trois sites imaginés pour montrer ce que nous concevons sur
            ordinateur, téléphone et tablette. Ce sont des projets fictifs, pas des commandes livrées.
          </p>
        </div>

        <div className="atelier" data-atelier>
          <CanonLines className="atelier__canon" />
          <div className="atelier__frame atelier__frame--a" data-depth="0.12">
            <DesktopMockup />
          </div>
          <div className="atelier__frame atelier__frame--b" data-depth="-0.08">
            <PhoneMockup />
          </div>
          <div className="atelier__frame atelier__frame--c" data-depth="0.22">
            <TabletMockup />
          </div>
          <div className="atelier__ornament" data-depth="-0.18">
            <Image src="/matieres/lys.webp" alt="" width={736} height={825} />
          </div>
        </div>

        {scene.folios ? <Folios items={scene.folios} numeral={scene.numeral} /> : null}
      </div>
    </section>
  );
}
