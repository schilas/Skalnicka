"use client"

import React from "react";
import { roomsData } from "@/data/chataData";
import { BedDouble, BedSingle, Users, Home, CheckCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export const RoomCards: React.FC = () => {
  return (
    <section className="w-full py-16 bg-background" id="izby">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <Badge variant="outline" className="px-3 py-1 mb-3 text-xs uppercase bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/30">
            Dispozícia a ubytovanie
          </Badge>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-foreground">
            Rozloženie izieb a lôžok pre 9 osôb
          </h2>
          <p className="mt-3 text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Chata Skalnička ponúka 3 samostatné nepriechodné spálne v podkroví a na prízemí, priestrannú obývačku s krbom a plne vybavenú kuchyňu.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {roomsData.map((room) => (
            <div
              key={room.id}
              className="flex flex-col justify-between p-6 rounded-2xl border border-border bg-card shadow-sm hover:shadow-md transition-all relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-bl-full pointer-events-none group-hover:scale-110 transition-transform" />
              
              <div>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="secondary" className="bg-muted text-foreground/80 font-semibold text-xs">
                    {room.floor === "Podkrovie" ? "Podkrovie (1. poschodie)" : "Prízemie"}
                  </Badge>
                  <div className="flex items-center gap-1 text-xs font-bold text-amber-600">
                    <Users className="w-3.5 h-3.5" />
                    <span>{room.capacity || (room.fixedBeds + room.extraBeds)} osoby</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-foreground mt-2">{room.name}</h3>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{room.description}</p>

                {/* Bed configuration */}
                <div className="mt-6 pt-4 border-t border-border/60 space-y-2.5">
                  <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground block mb-1">
                    Rozloženie lôžok:
                  </span>
                  {room.beds ? (
                    room.beds.map((bed, idx) => (
                      <div key={idx} className="flex items-center gap-2.5 text-sm font-medium text-foreground">
                        {bed.type === "manželská posteľ" ? (
                          <BedDouble className="w-4 h-4 text-amber-600 shrink-0" />
                        ) : (
                          <BedSingle className="w-4 h-4 text-amber-600 shrink-0" />
                        )}
                        <span>
                          <strong>{bed.count}×</strong> {bed.type}
                        </span>
                      </div>
                    ))
                  ) : (
                    <div className="flex items-center gap-2.5 text-sm font-medium text-foreground">
                      <BedDouble className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>{room.bedDescription}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Features checklist */}
              {room.features && room.features.length > 0 && (
                <div className="mt-6 pt-4 border-t border-border/60">
                  <ul className="space-y-1.5">
                    {room.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-muted-foreground">
                        <CheckCircle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Common areas highlights */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6 p-6 md:p-8 rounded-2xl bg-muted/40 border border-border">
          <div className="space-y-2">
            <div className="flex items-center gap-2 font-bold text-lg text-foreground">
              <Home className="w-5 h-5 text-amber-600" />
              <span>Spoločenská obývačka s krbom</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Veľká obývacia miestnosť na prízemí s krbovými kachľami, pohodlnou sedačkou, jedálenským posedením a Smart TV so satelitom. Ideálne miesto pre spoločné večery s rodinou či priateľmi.
            </p>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2 font-bold text-lg text-foreground">
              <CheckCircle className="w-5 h-5 text-amber-600" />
              <span>Kompletne vybavená kuchyňa a kúpeľňa</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              V kuchyni nájdete elektrickú varnú dosku, chladničku s mrazničkou, mikrovlnku, rýchlovarnú kanvicu a všetok riad. Kúpeľňa disponuje sprchovacím kútom, umývadlom a WC, plus ďalšie samostatné WC v objekte.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RoomCards;
