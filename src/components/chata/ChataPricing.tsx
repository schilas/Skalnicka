"use client"

import React, { useState } from "react";
import { Pricing } from "@/components/ui/pricing-section-with-comparison";
import { priceSeasonsData } from "@/data/chataData";
import { PriceSeason } from "@/types/chata";
import { Calendar, CheckCircle2, ShieldAlert, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface ChataPricingProps {
  onOpenInquiry?: (season?: PriceSeason) => void;
}

export const ChataPricing: React.FC<ChataPricingProps> = ({ onOpenInquiry }) => {
  const [selectedTab, setSelectedTab] = useState<"all" | "comparison">("comparison");

  return (
    <section className="w-full py-12 bg-background" id="cennik">
      <div className="max-w-7xl mx-auto px-4">
        {/* Comparison Section */}
        <Pricing
          seasons={priceSeasonsData}
          onSelectSeason={(season) => onOpenInquiry && onOpenInquiry(season)}
        />

        {/* All Seasons Detailed Grid */}
        <div className="mt-16">
          <div className="text-center mb-10">
            <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight text-foreground">
              Kompletne rozpis všetkých 5 sezónnych období
            </h3>
            <p className="text-muted-foreground text-sm sm:text-base mt-2 max-w-2xl mx-auto">
              Cena je vždy za celú chatu (maximálne 9 osôb) na 1 noc vrátane energií a dreva do krbu.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {priceSeasonsData.map((season) => (
              <div
                key={season.id}
                className="flex flex-col justify-between p-6 rounded-2xl border border-border bg-card shadow-sm hover:shadow-md transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-lg font-bold text-foreground">{season.name}</span>
                    {season.id === "weekend" && (
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/15 text-amber-600">
                        Top voľba
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {season.weekdayRule} | {season.dateFrom} – {season.dateTo}
                  </p>

                  <div className="mt-6 flex items-baseline gap-1">
                    <span className="text-3xl font-extrabold text-foreground">{season.pricePerObjectNight} €</span>
                    <span className="text-sm font-medium text-muted-foreground">/ objekt / noc</span>
                  </div>

                  <div className="mt-4 pt-4 border-t border-border/60 space-y-2 text-sm text-foreground/90">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Minimálna dĺžka pobytu: <strong>{season.minimumNights} noci</strong></span>
                    </div>
                    {season.notes && (
                      <div className="flex items-start gap-2 text-xs text-muted-foreground pt-1">
                        <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <span>{season.notes}</span>
                      </div>
                    )}
                  </div>
                </div>

                <Button
                  onClick={() => onOpenInquiry && onOpenInquiry(season)}
                  variant="outline"
                  className="w-full mt-6 gap-2 border-amber-600/30 hover:bg-amber-600 hover:text-white font-semibold transition-colors"
                >
                  <Calendar className="w-4 h-4" />
                  Overiť dostupnosť termínu
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChataPricing;
