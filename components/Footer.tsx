import Link from "next/link";
import { credits } from "@/lib/photos";
import { directionsUrl, site, telUrl } from "@/lib/site";

export function Footer() {
  const a = site.address;
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <div>
          <p className="footer-name">{site.name}</p>
          <address>{a.unit}, {a.landmark}<br />{a.area}, {a.city}, {a.state} {a.pin}</address>
        </div>
        <nav aria-label="Footer">
          <Link href="/physiotherapy">Physiotherapy</Link>
          <Link href="/weight-loss">Weight loss</Link>
          <Link href="/contact">Contact</Link>
          <a href={directionsUrl} target="_blank" rel="noreferrer">Get directions</a>
          {telUrl && <a href={telUrl}>Call +{site.phone}</a>}
        </nav>
      </div>
      <p className="wrap fine">This website gives general information. It does not replace an examination by a physiotherapist or doctor.</p>
      <details className="wrap fine credits">
        <summary>Photo credits</summary>
        <p>Photos show models, not patients of this centre. By Nenad Stojkovic (Shixart1985), <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>, resized and cropped:{" "}
          {credits.map((c, i) => <span key={c.url}>{i > 0 && ", "}<a href={c.url}>{c.what}</a></span>)}. Other photos are public domain (CC0), from StockSnap and rawpixel.</p>
      </details>
    </footer>
  );
}
