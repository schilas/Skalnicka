"use client"

import React from "react";
import { Check, Minus, MoveRight, Calendar, Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { priceSeasonsData } from "@/data/chataData";
import { PriceSeason } from "@/types/chata";

export interface PricingProps {
  seasons?: PriceSeason[];
  onSelectSeason?: (season: PriceSeason) => void;
}

function Pricing({ seasons = priceSeasonsData, onSelectSeason }: PricingProps) {
  // We display top 3 periods across the grid (Weekend, Workdays, New Year / Christmas) for clear comparison,
  // or dynamically render all seasons.
  const displaySeasons = seasons.slice(0, 3);

  const featuresList = [
    { name: "Prenájom celej chaty (až 9 osôb)", weekend: true, workdays: true, holiday: true },
    { name: "Posteľná bielizeň a uteráky", weekend: true, workdays: true, holiday: true },
    { name: "Palivové drevo do krbu v cene", weekend: true, workdays: true, holiday: true },
    { name: "Vysokorýchlostné WiFi pripojenie", weekend: true, workdays: true, holiday: true },
    { name: "Súkromné parkovanie pre 10 áut", weekend: true, workdays: true, holiday: true },
    { name: "Využitie altánku, grilu a kotlíka", weekend: true, workdays: true, holiday: true },
    { name: "Detská postieľka a stolička (po dohode)", weekend: true, workdays: true, holiday: true },
    { name: "Malé domáce zviera", weekend: "15 € / pobyt", workdays: "15 € / pobyt", holiday: "15 € / pobyt" },
    { name: "Minimálny počet nocí", weekend: "2 noci", workdays: "3 noci", holiday: "3 noci" },
  ];

  return (
    <div className="w-full py-16 lg:py-24 bg-card/40 border-y border-border/50">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex text-center justify-center items-center gap-4 flex-col mb-16">
          <Badge variant="outline" className="px-4 py-1 text-sm bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/30">
            Cenník ubytovania
          </Badge>
          <div className="flex gap-3 flex-col max-w-3xl">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-foreground">
              Transparentné ceny za celý objekt
            </h2>
            <p className="text-base md:text-lg leading-relaxed text-muted-foreground">
              Prenájom celej Chaty Skalnička v Studenej doline pri Nižnej. Žiadne skryté poplatky, v cene je zahrnuté palivové drevo, energie aj súkromné parkovanie pre 10 áut.
            </p>
          </div>

          <div className="grid text-left w-full grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x border border-border rounded-2xl bg-background shadow-lg mt-8 overflow-hidden">
            {/* Header / Blank in mobile or Title in desktop */}
            <div className="hidden md:flex flex-col justify-end p-6 bg-muted/30">
              <span className="text-lg font-bold text-foreground">Sezóna a termíny</span>
              <span className="text-xs text-muted-foreground mt-1">Vyberte si termín pre Váš pobyt na Orave</span>
            </div>

            {/* Season Columns Header */}
            {displaySeasons.map((season, idx) => (
              <div key={season.id} className="p-6 gap-3 flex flex-col bg-card hover:bg-accent/10 transition-colors relative">
                {idx === 0 && (
                  <Badge className="absolute top-4 right-4 bg-amber-600 text-white text-[10px] uppercase font-bold">
                    Najobľúbenejšie
                  </Badge>
                )}
                <div>
                  <p className="text-xl md:text-2xl font-bold text-foreground">{season.name}</p>
                  <p className="text-xs text-muted-foreground mt-1 min-h-[36px]">
                    {season.weekdayRule} ({season.dateFrom} – {season.dateTo})
                  </p>
                </div>

                <div className="flex items-baseline gap-1 my-2">
                  <span className="text-4xl font-extrabold text-foreground">{season.pricePerObjectNight} €</span>
                  <span className="text-sm font-medium text-muted-foreground"> / objekt / noc</span>
                </div>

                <p className="text-xs text-muted-foreground italic">
                  Minimálny pobyt: {season.minimumNights} {season.minimumNights === 2 ? "noci" : "noci"}
                </p>

                <Button
                  variant={idx === 0 ? "default" : "outline"}
                  className={idx === 0 ? "gap-2 mt-4 bg-amber-600 hover:bg-amber-700 text-white w-full font-semibold" : "gap-2 mt-4 w-full font-semibold"}
                  onClick={() => onSelectSeason && onSelectSeason(season)}
                >
                  <Calendar className="w-4 h-4" /> Overiť termín <MoveRight className="w-4 h-4 ml-auto" />
                </Button>
              </div>
            ))}

            {/* Comparison Rows */}
            <div className="col-span-1 md:col-span-4 bg-muted/40 px-6 py-4 border-t border-border font-bold text-sm uppercase tracking-wider text-muted-foreground">
              Zahrnuté v cene a vybavenie
            </div>

            {featuresList.map((feature, featureIdx) => (
              <React.Fragment key={featureIdx}>
                {/* Feature Name */}
                <div className="px-6 py-4 flex items-center font-medium text-sm md:text-base border-t border-border bg-muted/10">
                  {feature.name}
                </div>

                {/* Weekend Value */}
                <div className="px-6 py-4 flex justify-between md:justify-center items-center border-t border-border text-sm">
                  <span className="md:hidden font-medium text-muted-foreground">Víkend:</span>
                  {typeof feature.weekend === "boolean" ? (
                    feature.weekend ? (
                      <Check className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                    ) : (
                      <Minus className="w-5 h-5 text-muted-foreground" />
                    )
                  ) : (
                    <span className="font-semibold text-foreground">{feature.weekend}</span>
                  )}
                </div>

                {/* Workdays Value */}
                <div className="px-6 py-4 flex justify-between md:justify-center items-center border-t border-border text-sm">
                  <span className="md:hidden font-medium text-muted-foreground">Pracovné dni:</span>
                  {typeof feature.workdays === "boolean" ? (
                    feature.workdays ? (
                      <Check className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                    ) : (
                      <Minus className="w-5 h-5 text-muted-foreground" />
                    )
                  ) : (
                    <span className="font-semibold text-foreground">{feature.workdays}</span>
                  )}
                </div>

                {/* Holiday Value */}
                <div className="px-6 py-4 flex justify-between md:justify-center items-center border-t border-border text-sm">
                  <span className="md:hidden font-medium text-muted-foreground">Vianoce/Silvester:</span>
                  {typeof feature.holiday === "boolean" ? (
                    feature.holiday ? (
                      <Check className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                    ) : (
                      <Minus className="w-5 h-5 text-muted-foreground" />
                    )
                  ) : (
                    <span className="font-semibold text-foreground">{feature.holiday}</span>
                  )}
                </div>
              </React.Fragment>
            ))}
          </div>

          <div className="mt-8 flex items-center gap-2 text-xs sm:text-sm text-muted-foreground bg-muted/30 px-6 py-3 rounded-lg border border-border/50">
            <Info className="w-4 h-4 text-amber-600 shrink-0" />
            <span>
              <strong>Férové podmienky:</strong> Žiadne doplatky za upratovanie pri bežnom odovzdaní chaty. Pobyt vychovaného psíka len za jednorazový poplatok 15 € na celý pobyt. Vratná kaucia na prípadné škody sa rieši pri nástupe.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export { Pricing };
