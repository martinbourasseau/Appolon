import type { Metadata } from "next";
import { site } from "@/content/site";
import { scenes } from "@/content/scenes";
import Link from "next/link";

export const metadata: Metadata = { title: "Mentions légales", alternates: { canonical: "/mentions-legales" } };

export default function MentionsLegales() {
  const { publisher, siret, address, host } = site.legal;
  const rows = [
    ["Éditeur", publisher],
    ["SIRET", siret],
    ["Adresse", address],
    ["Hébergeur", host],
  ] as const;
  return (
    <main id="contenu" className="legal">
      <Link href="/" className="legal__back">← Apollon</Link>
      <h1>Mentions légales</h1>
      <dl>
        {rows
          .filter(([, v]) => v)
          .map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
      </dl>
      <h2 className="legal__h2">Crédits des œuvres</h2>
      <ul className="legal__credits">
        {scenes
          .filter((s) => s.opener?.credit)
          .map((s) => (
            <li key={s.id}>
              <span>Scène {s.numeral}</span> {s.opener?.credit}
            </li>
          ))}
        <li>
          <span>Éléments découpés</span> Images fournies par Martin Bourasseau (fleurs, nuages, colonnes, rideau, globe, lyre, soleil, ciels
          nocturnes) — détourages réalisés pour le site.
        </li>
      </ul>
    </main>
  );
}
