import React from "react";
import type { Metadata } from "next";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Navigation, 
  Car, 
  ShieldCheck,
  CheckCircle2
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { InquiryForm } from "@/components/chata/InquiryForm";
import { accommodationData } from "@/data/chataData";

export const metadata: Metadata = {
  title: "Kontakt a poloha | Chata Skalnička Orava",
  description:
    "Kontaktné údaje, presná poloha, mapa a dopytový formulár pre Chatu Skalnička v Studenej doline pri obci Nižná. Zavolajte nám alebo pošlite správu.",
  alternates: {
    canonical: "/kontakt",
  },
};

export default function ContactPage() {
  return (
    <div className="flex flex-col w-full overflow-x-hidden">
      {/* Header hero */}
      <section className="bg-gradient-to-b from-amber-600/10 via-background to-background pt-24 pb-16 border-b border-border/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl text-center">
          <Badge variant="outline" className="px-3.5 py-1.5 mb-4 text-xs font-bold uppercase tracking-wider bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20">
            Spojte sa s nami
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-foreground">
            Kontakt na Chatu Skalnička
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            Sme tu pre Vás. Ak máte akékoľvek otázky ohľadom dostupnosti termínov, cenníka, vybavenia pre deti či výletov na Orave, neváhajte nás kontaktovať telefonicky, e-mailom alebo cez formulár.
          </p>
        </div>
      </section>

      {/* Kontaktné karty a informácie */}
      <section className="py-16 sm:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Ľavý stĺpec: Údaje a mapa */}
            <div className="lg:col-span-5 space-y-8">
              <div className="p-8 rounded-3xl bg-card border border-border shadow-md space-y-6">
                <h3 className="text-2xl font-extrabold text-foreground tracking-tight border-b border-border/60 pb-4">
                  Priame kontakty
                </h3>

                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-amber-600/10 text-amber-600 flex items-center justify-center shrink-0">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground block">Adresa ubytovania</span>
                      <span className="font-extrabold text-lg text-foreground block mt-0.5">Chata Skalnička</span>
                      <span className="text-sm text-muted-foreground block">Studená dolina, 027 43 Nižná, Orava</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-amber-600/10 text-amber-600 flex items-center justify-center shrink-0">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground block">Telefónne číslo</span>
                      <a href="tel:+421900000000" className="font-extrabold text-lg text-amber-600 hover:text-amber-700 block mt-0.5">
                        {accommodationData.phone}
                      </a>
                      <span className="text-xs text-muted-foreground block">Denne od 8:00 do 20:00</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-amber-600/10 text-amber-600 flex items-center justify-center shrink-0">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground block">E-mail</span>
                      <a href={`mailto:${accommodationData.email}`} className="font-extrabold text-base text-foreground hover:text-amber-600 block mt-0.5">
                        {accommodationData.email}
                      </a>
                      <span className="text-xs text-muted-foreground block">Odpovedáme spravidla do 24 hodín</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-border/60 space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground font-medium flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-amber-600" />
                      Príchod (Check-in):
                    </span>
                    <span className="font-bold text-foreground">14:00 – 18:00</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground font-medium flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-amber-600" />
                      Odchod (Check-out):
                    </span>
                    <span className="font-bold text-foreground">do 10:00</span>
                  </div>
                </div>
              </div>

              {/* Poloha a navigácia info */}
              <div className="p-6 rounded-3xl bg-muted/40 border border-border space-y-4">
                <div className="flex items-center gap-2.5 font-bold text-lg text-foreground">
                  <Navigation className="w-5 h-5 text-amber-600" />
                  <span>GPS poloha a dostupnosť</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Súradnice objektu: <strong className="text-foreground">{accommodationData.gpsLat} N, {accommodationData.gpsLng} E</strong>. Prístupová cesta do Studenej doliny je celoročne udržiavaná a zjazdná pre osobné automobily. Parkovanie je bezplatné priamo pri chate.
                </p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${accommodationData.gpsLat},${accommodationData.gpsLng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-bold text-amber-600 hover:text-amber-700 underline"
                >
                  Otvoriť polohu v Google Maps &rarr;
                </a>
              </div>
            </div>

            {/* Pravý stĺpec: Dopytový formulár */}
            <div className="lg:col-span-7" id="dopyt">
              <div className="mb-6">
                <h3 className="text-2xl sm:text-3xl font-black text-foreground tracking-tight">
                  Napíšte nám alebo overte termín
                </h3>
                <p className="text-muted-foreground text-sm sm:text-base mt-1">
                  Vyplňte krátky dopytový formulár a my Vám obratom pošleme ponuku na mieru pre Vašu skupinu.
                </p>
              </div>

              <InquiryForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
