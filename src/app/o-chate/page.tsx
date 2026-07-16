import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { 
  Home as HomeIcon, 
  Users, 
  BedDouble, 
  Bath, 
  Flame, 
  Trees, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles,
  ShieldCheck,
  Calendar
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { RoomCards } from "@/components/chata/RoomCards";
import { AmenityGrid } from "@/components/chata/AmenityGrid";
import { InquiryForm } from "@/components/chata/InquiryForm";
import { accommodationData, roomsData } from "@/data/chataData";

export const metadata: Metadata = {
  title: "O chate | Chata Skalnička Orava",
  description:
    "Detailné predstavenie Chaty Skalnička v Studenej doline pri Nižnej. Pozrite si pôdorys, rozloženie 3 spální, 2 kúpeľní a kompletné vybavenie pre 9 hostí.",
  alternates: {
    canonical: "/o-chate",
  },
};

export default function AboutChataPage() {
  return (
    <div className="flex flex-col w-full overflow-x-hidden">
      {/* Header hero */}
      <section className="bg-gradient-to-b from-amber-600/10 via-background to-background pt-24 pb-16 border-b border-border/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl text-center">
          <Badge variant="outline" className="px-3.5 py-1.5 mb-4 text-xs font-bold uppercase tracking-wider bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20">
            Detailné informácie o ubytovaní
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-foreground">
            Chata Skalnička – Váš domov v prírode
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            {accommodationData.headline} Spoznajte každý detail našej drevenej chaty, usporiadanie miestností, nadštandardné vybavenie a pozemok v tichej časti Studenej doliny.
          </p>
        </div>
      </section>

      {/* Príbeh a popis chaty (Dlhé predstavenie) */}
      <section className="py-16 sm:py-24 bg-background border-b border-border/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
                Spojenie tradičnej oravskej architektúry s moderným komfortom
              </h2>
              {accommodationData.longDescription.map((para, idx) => (
                <p key={idx} className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                  {para}
                </p>
              ))}
              <div className="pt-4 grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl bg-muted/40 border border-border text-center">
                  <span className="block text-2xl font-black text-amber-600">9 osôb</span>
                  <span className="text-xs text-muted-foreground font-semibold uppercase">Maximálna kapacita</span>
                </div>
                <div className="p-4 rounded-2xl bg-muted/40 border border-border text-center">
                  <span className="block text-2xl font-black text-amber-600">3 spálne</span>
                  <span className="text-xs text-muted-foreground font-semibold uppercase">+ spoločenská obývačka</span>
                </div>
                <div className="p-4 rounded-2xl bg-muted/40 border border-border text-center col-span-2 sm:col-span-1">
                  <span className="block text-2xl font-black text-amber-600">1 500 m²</span>
                  <span className="text-xs text-muted-foreground font-semibold uppercase">Súkromný pozemok</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl overflow-hidden shadow-xl border border-border bg-card">
                <img
                  src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=800&auto=format&fit=crop"
                  alt="Chata Skalnička exteriér a okolitá príroda"
                  className="w-full h-80 object-cover"
                />
                <div className="p-6 bg-card">
                  <h4 className="font-bold text-lg text-foreground">Ticho lesa pri obci Nižná</h4>
                  <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                    Ubytovanie je umiestnené priamo pri lese, mimo hlavného cestného ťahu, čo zaručuje absolútny pokoj a bezpečie pre vaše deti.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rozloženie spální a priestorov (RoomCards detail) */}
      <section className="py-20 sm:py-28 bg-muted/30 border-b border-border/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <Badge variant="outline" className="px-3 py-1 mb-4 text-xs font-bold uppercase tracking-wider bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20">
              Usporiadanie lôžok a spální
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
              Presné rozloženie miestností
            </h2>
            <p className="mt-4 text-base sm:text-lg text-muted-foreground">
              Pozrite si detailný popis spální v podkroví a na prízemí, aby ste si vedeli perfektne rozplánovať pobyt s rodinou či priateľmi.
            </p>
          </div>

          <RoomCards />
        </div>
      </section>

      {/* Kompletné vybavenie (AmenityGrid všetky kategórie) */}
      <section className="py-20 sm:py-28 bg-background border-b border-border/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <Badge variant="outline" className="px-3 py-1 mb-4 text-xs font-bold uppercase tracking-wider bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20">
              40+ položiek vybavenia
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
              Kompletný zoznam vybavenia a služieb
            </h2>
            <p className="mt-4 text-base sm:text-lg text-muted-foreground">
              Na chate nájdete všetko potrebné pre bezstarostnú dovolenku. Od plne zariadenej kuchyne až po detskú postieľku či záhradný gril.
            </p>
          </div>

          <AmenityGrid />
        </div>
      </section>

      {/* Dopytová sekcia */}
      <section id="dopyt" className="py-20 sm:py-28 bg-muted/20 scroll-mt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="text-center mb-12">
            <Badge variant="outline" className="px-3 py-1 mb-3 text-xs font-bold uppercase tracking-wider bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20">
              Rezervácia termínu
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
              Páči sa Vám naša chata? Pošlite dopyt
            </h2>
            <p className="mt-3 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              Zvoľte si požadované dátumy a počet osôb. Ozveme sa Vám s potvrdením dostupnosti a konečnej ceny.
            </p>
          </div>

          <InquiryForm />
        </div>
      </section>
    </div>
  );
}
