import React from "react";
import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { ChataGallery } from "@/components/chata/ChataGallery";
import { InquiryForm } from "@/components/chata/InquiryForm";

export const metadata: Metadata = {
  title: "Galéria fotografií | Chata Skalnička Orava",
  description:
    "Prezrite si kompletnú fotogalériu Chaty Skalnička na Orave. Fotografie exteriéru, obývačky s krbom, 3 spální, kuchyne a veľkého pozemku v Studenej doline.",
  alternates: {
    canonical: "/galeria",
  },
};

export default function GalleryPage() {
  return (
    <div className="flex flex-col w-full overflow-x-hidden">
      {/* Header banner */}
      <section className="bg-gradient-to-b from-amber-600/10 via-background to-background pt-24 pb-16 border-b border-border/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl text-center">
          <Badge variant="outline" className="px-3.5 py-1.5 mb-4 text-xs font-bold uppercase tracking-wider bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20">
            Fotogaléria ubytovania
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-foreground">
            Autentické zábery z Chaty Skalnička
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            Prezrite si naše priestory zvnútra aj zvonku. Využite filtre pre rýchly výber konkrétnych miestností, záhrady alebo okolitej oravskej prírody. Kliknutím na fotografiu si ju zväčšíte na celú obrazovku.
          </p>
        </div>
      </section>

      {/* Hlavný galériový blok */}
      <section className="py-16 sm:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <ChataGallery title="" description="" />
        </div>
      </section>

      {/* Dopytová sekcia */}
      <section id="dopyt" className="py-20 sm:py-28 bg-muted/30 border-t border-border/60 scroll-mt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="text-center mb-12">
            <Badge variant="outline" className="px-3 py-1 mb-3 text-xs font-bold uppercase tracking-wider bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20">
              Pobyt v Chate Skalnička
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
              Oslovili Vás naše priestory? Pošlite nám dopyt
            </h2>
            <p className="mt-3 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              Zvoľte si Váš termín v kalendári a overte si voľné kapacity pre Vašu dovolenku na Orave.
            </p>
          </div>

          <InquiryForm />
        </div>
      </section>
    </div>
  );
}
