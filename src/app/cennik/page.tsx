import React from "react";
import type { Metadata } from "next";
import { 
  CheckCircle2, 
  AlertCircle, 
  Wallet, 
  ShieldAlert, 
  CalendarCheck, 
  Dog, 
  Clock, 
  Info,
  HelpCircle
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ChataPricing } from "@/components/chata/ChataPricing";
import { InquiryForm } from "@/components/chata/InquiryForm";
import { accommodationData } from "@/data/chataData";

export const metadata: Metadata = {
  title: "Cenník ubytovania a podmienky | Chata Skalnička Orava",
  description:
    "Cenník ubytovania pre Chatu Skalnička v Studenej doline podľa sezón. Informácie o cene za objekt a noc, zahrnutých službách, poplatku za zviera a storno podmienkach.",
  alternates: {
    canonical: "/cennik",
  },
};

export default function PricingPage() {
  return (
    <div className="flex flex-col w-full overflow-x-hidden">
      {/* Header hero */}
      <section className="bg-gradient-to-b from-amber-600/10 via-background to-background pt-24 pb-16 border-b border-border/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl text-center">
          <Badge variant="outline" className="px-3.5 py-1.5 mb-4 text-xs font-bold uppercase tracking-wider bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20">
            Cenník ubytovania
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-foreground">
            Transparentné ceny a podmienky pobytu
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            Všetky uvedené ceny sú za celú chatu a noc (až pre 9 osôb). Žiadne skryté poplatky – v cene máte zahrnuté energie, drevo do krbu, posteľnú bielizeň, uteráky, parkovanie aj Wi-Fi.
          </p>
        </div>
      </section>

      {/* Hlavný cenníkový blok */}
      <section className="py-16 sm:py-24 bg-background border-b border-border/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <ChataPricing />
        </div>
      </section>

      {/* Podrobné platobné a storno podmienky z PRD (Sekcia 13.4) */}
      <section className="py-16 sm:py-24 bg-muted/30 border-b border-border/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <div className="text-center mb-12">
            <Badge variant="outline" className="px-3 py-1 mb-3 text-xs font-bold uppercase tracking-wider bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20">
              Platba, kaucia a storno
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
              Záloha, doplatok a storno podmienky
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              Férové a prehľadné pravidlá pre záväznú rezerváciu vášho termínu v Chate Skalnička.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Záloha a platba */}
            <div className="p-8 rounded-3xl bg-card border border-border shadow-sm space-y-4">
              <div className="flex items-center gap-3 text-amber-600">
                <Wallet className="w-7 h-7 shrink-0" />
                <h3 className="text-xl font-extrabold text-foreground">Rezervačná záloha a doplatok</h3>
              </div>
              <ul className="space-y-3 text-sm text-muted-foreground leading-relaxed pt-2">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                  <span>
                    <strong>Záloha za pobyt:</strong> Pre záväzné potvrdenie rezervácie termínu sa hradí záloha vo výške <strong className="text-foreground font-semibold">30 % až 50 % z celkovej ceny pobytu</strong> bankovým prevodom.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                  <span>
                    <strong>Doplatok:</strong> Zvyšná časť sumy sa hradí prevodom na účet pred nástupom na pobyt alebo v hotovosti pri príchode (check-in) podľa dohody.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                  <span>
                    <strong>Vratná kaucia:</strong> Pri prevzatí objektu sa skladá vratná kaucia na prípadné škody vo výške <strong className="text-foreground font-semibold">150 €</strong> (vracia sa pri bezproblémovom odovzdaní chaty).
                  </span>
                </li>
              </ul>
            </div>

            {/* Storno podmienky */}
            <div className="p-8 rounded-3xl bg-card border border-border shadow-sm space-y-4">
              <div className="flex items-center gap-3 text-amber-600">
                <ShieldAlert className="w-7 h-7 shrink-0" />
                <h3 className="text-xl font-extrabold text-foreground">Storno podmienky</h3>
              </div>
              <ul className="space-y-3 text-sm text-muted-foreground leading-relaxed pt-2">
                <li className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-amber-600 shrink-0 mt-1" />
                  <span>
                    <strong>Viac ako 30 dní pred príchodom:</strong> Zrušenie pobytu je bez storno poplatku, uplatnená záloha sa vracia v plnej výške.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-amber-600 shrink-0 mt-1" />
                  <span>
                    <strong>15 až 30 dní pred príchodom:</strong> Storno poplatok predstavuje <strong className="text-foreground font-semibold">50 % z uhradenej zálohy</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-destructive shrink-0 mt-1" />
                  <span>
                    <strong>Menej ako 15 dní pred príchodom:</strong> Uhradená záloha prepadá v prospech ubytovateľa ako storno poplatok.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Dôležité časy príchodu a odchodu */}
          <div className="mt-8 p-6 rounded-2xl bg-amber-500/5 border border-amber-500/20 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-600/10 text-amber-600 flex items-center justify-center shrink-0 font-bold">
                IN
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground block">Čas príchodu (Check-in)</span>
                <span className="text-base font-extrabold text-foreground">14:00 – 18:00</span>
                <span className="text-xs text-muted-foreground block">alebo po individuálnej dohode</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-600/10 text-amber-600 flex items-center justify-center shrink-0 font-bold">
                OUT
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground block">Čas odchodu (Check-out)</span>
                <span className="text-base font-extrabold text-foreground">do 10:00</span>
                <span className="text-xs text-muted-foreground block">pre prípravu chaty pre ďalších hostí</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dopytová sekcia */}
      <section id="dopyt" className="py-20 sm:py-28 bg-background scroll-mt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="text-center mb-12">
            <Badge variant="outline" className="px-3 py-1 mb-3 text-xs font-bold uppercase tracking-wider bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20">
              Cenová kalkulácia na mieru
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
              Pošlite dopyt a získajte presnú cenu pobytu
            </h2>
            <p className="mt-3 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              Vyplňte požadovaný termín, počet dospelých a detí. Obratom Vám pošleme potvrdenie dostupnosti a presný rozpis ceny.
            </p>
          </div>

          <InquiryForm />
        </div>
      </section>
    </div>
  );
}
