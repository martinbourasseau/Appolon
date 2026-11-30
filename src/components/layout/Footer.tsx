import Link from "next/link";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="footer">
      <p className="footer__sig">{site.signature}</p>
      {site.location ? <p>{site.location}</p> : null}
      <p>
        <a href={site.parent.href}>{site.parent.name}</a> · <Link href="/mentions-legales">Mentions légales</Link>
      </p>
    </footer>
  );
}
