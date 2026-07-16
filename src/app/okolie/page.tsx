import React from "react";
import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { NearbyPlacesGrid } from "@/components/chata/NearbyPlacesGrid";
import { InquiryForm } from "@/components/chata/InquiryForm";

export const metadata: Metadata = {
  title: "Okolie a výlety | Chata Skalnička Orava",
  description:
    "Objavte top výlety na Orave a v Roháčoch. Turistika v Západných Tatrách, lyžovanie na Spálenej, Oravský hrad, Meander Oravice a reštaurácie v blízkosti Chaty Skalnička.",
  alternates: {
    canonical: "/okolie",
  },
};

export default function NearbyPage() {
  return (
    <div className="flex flex-col w-full overflow-x-hidden">
      {/* Header hero */}
      <section className="bg-gradient-to-b from-amber-600/10 via-background to-background pt-24 pb-16 border-b border-border/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl text-center">
          <Badge variant="outline" className="px-3.5 py-1.5 mb-4 text-xs font-bold uppercase tracking-wider bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20">
            Kam na výlet na Orave
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-foreground">
            Sprievodca okolím Chaty Skalnička
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            Studená dolina a jej blízke okolie ponúkajú celoročné vyžitie. Či plánujete vysokohorskú turistiku v Roháčoch, zimnú lyžovačku na Spálenej, relax v termálnych prameňoch v Oraviciach alebo návštevu majestátneho Oravského hradu, všetko máte na dosah od chaty.
          </p>
        </div>
      </section>

      {/* Hlavný mriežkový blok s filtrom a mapami */}
      <section className="py-16 sm:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <NearbyPlacesGrid />
        </div>
      </section>

      {/* Dopytová sekcia */}
      <section id="dopyt" className="py-20 sm:py-28 bg-muted/30 border-t border-border/60 scroll-mt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="text-center mb-12">
            <Badge variant="outline" className="px-3 py-1 mb-3 text-xs font-bold uppercase tracking-wider bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20">
              Spojte výlety s ubytovaním
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
              Chcete zažiť Oravu naplno? Rezervujte si termín
            </h2>
            <p className="mt-3 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              Pošlite nám nezáväzný dopyt na Vašu dovolenku a my Vám potvrdíme dostupnosť Chaty Skalnička.
            </p>
          </div>

          <InquiryForm />
        </div>
      </section>
    </div>
  );
}
