import React from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock, ExternalLink, ShieldCheck } from "lucide-react";
import { accommodationData } from "@/data/chataData";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-card border-t border-border/80 text-foreground/80 pt-16 pb-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-border/60">
          {/* Column 1: About */}
          <div className="flex flex-col space-y-4">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-xl bg-amber-600 flex items-center justify-center text-white font-black text-lg shadow-sm">
                S
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-lg tracking-tight text-foreground">
                  Chata Skalnička
                </span>
                <span className="text-[10px] tracking-wider text-muted-foreground uppercase -mt-1 font-semibold">
                  Studená dolina, Orava
                </span>
              </div>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Útulná drevená chata v Studenej doline pri Nižnej s kapacitou až 9 osôb. Krb, veľká záhrada s ihriskom 1 500 m², slnečná terasa a výlety v Roháčoch na dosah.
            </p>
            <div className="pt-2">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20">
                Hodnotenie hostí: {accommodationData.ratingValue} / 10 ({accommodationData.ratingCount} recenzií)
              </span>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="flex flex-col space-y-3">
            <h3 className="font-bold text-base text-foreground tracking-tight">Rýchla navigácia</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-amber-600 transition-colors">O chate</Link>
              </li>
              <li>
                <Link href="/izby" className="hover:text-amber-600 transition-colors">Dispozícia a izby</Link>
              </li>
              <li>
                <Link href="/vybavenie" className="hover:text-amber-600 transition-colors">Vybavenie a záhrada</Link>
              </li>
              <li>
                <Link href="/#cennik" className="hover:text-amber-600 transition-colors">Cenník a podmienky</Link>
              </li>
              <li>
                <Link href="/galeria" className="hover:text-amber-600 transition-colors">Fotogaléria</Link>
              </li>
              <li>
                <Link href="/okolie" className="hover:text-amber-600 transition-colors">Okolie, výlety a atrakcie</Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-amber-600 transition-colors">Blog a tipy na pobyt</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Address */}
          <div className="flex flex-col space-y-3" id="kontakt">
            <h3 className="font-bold text-base text-foreground tracking-tight">Kontaktné údaje</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-600 shrink-0 mt-1" />
                <span>
                  <strong>Adresa:</strong><br />
                  {accommodationData.address}<br />
                  {accommodationData.locationName}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-600 shrink-0" />
                <span>
                  <strong>Tel.:</strong> +421 900 000 000
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-600 shrink-0" />
                <span>
                  <strong>E-mail:</strong> info@chata-skalnicka.sk
                </span>
              </li>
              <li className="flex items-center gap-2.5 text-xs text-muted-foreground pt-1">
                <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                <span>Odpovedáme spravidla do 2 hodín</span>
              </li>
            </ul>
          </div>

          {/* Column 4: GPS & Map direct link */}
          <div className="flex flex-col space-y-3">
            <h3 className="font-bold text-base text-foreground tracking-tight">Mapa a prístup</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Chata je dostupná po asfaltovej ceste po celý rok. Súkromné parkovisko priamo pred objektom má kapacitu pre 10 áut.
            </p>
            <div className="p-3.5 rounded-xl bg-muted/40 border border-border/80 text-xs space-y-2">
              <div className="font-semibold text-foreground flex items-center justify-between">
                <span>GPS súradnice:</span>
                <span className="font-mono text-[11px] text-amber-600 font-bold">{accommodationData.gpsLat} N, {accommodationData.gpsLng} E</span>
              </div>
              <a
                href={`https://maps.google.com/?q=${accommodationData.gpsLat},${accommodationData.gpsLng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-amber-600 hover:text-amber-700 hover:underline pt-1"
              >
                Otvoriť navigáciu v Google Maps
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="pt-2">
              <Link
                href="/ochrana-sukromia"
                className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
                Ochrana súkromia a GDPR podmienky
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Chata Skalnička, Studená dolina, Nižná. Všetky práva vyhradené.</p>
          <div className="flex items-center gap-4">
            <Link href="/ochrana-sukromia" className="hover:underline">Podmienky ochrany osobných údajov</Link>
            <span>•</span>
            <Link href="/#dopyt" className="hover:underline text-amber-600 font-medium">Nezáväzný dopyt termínu</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
