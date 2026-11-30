import Image from "next/image";

/**
 * Trois propositions de maquettes — projets fictifs, présentés comme tels.
 * Chaque écran est une vraie page HTML composée à l'échelle de son appareil :
 * toutes les tailles sont en unités du conteneur (cqw), le rendu reste net
 * et proportionné quelle que soit la largeur du support.
 * Au survol (ou au focus), la page défile dans l'écran.
 * Images : compositions 3D originales (Three.js), rendues pour ce site.
 */

export function DesktopMockup() {
  return (
    <figure className="device device--desktop">
      <div className="device__body" tabIndex={0} aria-label="Maquette ordinateur : Fondation Délos, projet fictif. Survolez pour faire défiler.">
        <div className="device__bar" aria-hidden="true">
          <i />
          <i />
          <i />
          <span>fondation-delos</span>
        </div>
        <div className="device__screen">
          <div className="mk mk--delos" aria-hidden="true">
            <header className="mk__nav">
              <b className="mk__brand">Délos</b>
              <span>Expositions</span>
              <span>Collection</span>
              <span>Visiter</span>
              <em className="mk__btn">Billetterie</em>
            </header>
            <section className="delos__hero">
              <Image src="/maquettes/delos-colonne.webp" alt="" fill sizes="(max-width: 768px) 92vw, 50vw" className="delos__img" />
              <div className="delos__copy">
                <p className="delos__kicker">Exposition, du 12 mars au 30 août</p>
                <p className="delos__title">La lumière des Cyclades</p>
                <p className="delos__text">Marbres, bronzes et céramiques venus des îles, réunis pour la première fois.</p>
                <em className="mk__btn mk__btn--or">Réserver une visite</em>
              </div>
            </section>
            <section className="delos__strip">
              <div>
                <Image src="/maquettes/arches.webp" alt="" width={1400} height={933} sizes="15vw" />
                <p>Le portique d&apos;Apollon</p>
              </div>
              <div>
                <Image src="/maquettes/vases.webp" alt="" width={900} height={1125} sizes="15vw" />
                <p>Céramiques du VIe siècle</p>
              </div>
              <div className="delos__quote">
                <p>« Chaque salle s&apos;ouvre comme une page. »</p>
                <span>Le parcours de visite</span>
              </div>
            </section>
            <section className="delos__agenda">
              <p className="delos__h">Cette semaine</p>
              <ul>
                <li><b>Jeu.</b> Visite à la lanterne <span>19 h</span></li>
                <li><b>Sam.</b> Atelier de mosaïque <span>10 h</span></li>
                <li><b>Dim.</b> Concert sous le portique <span>17 h</span></li>
              </ul>
            </section>
          </div>
        </div>
      </div>
      <figcaption>Ordinateur · Fondation Délos, projet fictif</figcaption>
    </figure>
  );
}

export function PhoneMockup() {
  return (
    <figure className="device device--phone">
      <div className="device__body" tabIndex={0} aria-label="Maquette téléphone : Kéramos, projet fictif. Survolez pour faire défiler.">
        <div className="device__screen">
          <div className="mk mk--keramos" aria-hidden="true">
            <div className="mk__status">
              <span>9:41</span>
              <i className="mk__island" />
              <span>● ● ●</span>
            </div>
            <header className="mk__nav">
              <b className="mk__brand">Kéramos</b>
              <span className="mk__burger">
                <i />
                <i />
              </span>
            </header>
            <section className="keramos__hero">
              <Image src="/maquettes/vases.webp" alt="" width={900} height={1125} sizes="(max-width: 768px) 40vw, 14vw" />
            </section>
            <p className="keramos__title">Des formes anciennes pour la table d&apos;aujourd&apos;hui</p>
            <p className="keramos__text">Tournées à la main à Nantes, émaillées en petites séries.</p>
            <em className="mk__btn mk__btn--terre">Voir la collection</em>
            <div className="keramos__grid">
              <div>
                <i className="keramos__swatch keramos__swatch--terre" />
                <b>Amphore</b>
                <span>Terre cuite</span>
              </div>
              <div>
                <i className="keramos__swatch keramos__swatch--noir" />
                <b>Lécythe</b>
                <span>Émail noir</span>
              </div>
            </div>
          </div>
          <div className="keramos__tabs" aria-hidden="true">
            <span className="is-on">Accueil</span>
            <span>Collection</span>
            <span>Atelier</span>
            <span>Panier</span>
          </div>
        </div>
      </div>
      <figcaption>Téléphone · Kéramos, projet fictif</figcaption>
    </figure>
  );
}

export function TabletMockup() {
  return (
    <figure className="device device--tablet">
      <div className="device__body" tabIndex={0} aria-label="Maquette tablette : Odéon, atelier d'architecture, projet fictif. Survolez pour faire défiler.">
        <div className="device__screen">
          <div className="mk mk--odeon" aria-hidden="true">
            <header className="mk__nav">
              <b className="mk__brand">Odéon</b>
              <span>Projets</span>
              <span>Atelier</span>
              <em className="mk__btn">Nous écrire</em>
            </header>
            <p className="odeon__title">Bâtir avec la lumière du Sud</p>
            <div className="odeon__hero">
              <Image src="/maquettes/arches.webp" alt="" width={1400} height={933} sizes="(max-width: 768px) 50vw, 22vw" />
            </div>
            <div className="odeon__grid">
              <div>
                <b>Restauration</b>
                <span>Bâti ancien, pierre et chaux</span>
              </div>
              <div>
                <b>Habitat</b>
                <span>Maisons ouvertes sur la cour</span>
              </div>
              <div>
                <b>Lieux publics</b>
                <span>Halles, cloîtres, théâtres</span>
              </div>
              <div>
                <b>Paysage</b>
                <span>Jardins secs et terrasses</span>
              </div>
            </div>
            <div className="odeon__band">
              <p>« Une arche, c&apos;est une ombre que l&apos;on dessine. »</p>
            </div>
          </div>
        </div>
      </div>
      <figcaption>Tablette · Odéon, atelier d&apos;architecture, projet fictif</figcaption>
    </figure>
  );
}
