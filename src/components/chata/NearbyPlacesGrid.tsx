"use client"

import React, { useState, useMemo } from "react";
import { nearbyPlacesData } from "@/data/nearbyPlacesData";
import { NearbyCategory } from "@/types/chata";
import { 
  MapPin, 
  Navigation, 
  Snowflake, 
  Mountain, 
  Waves, 
  Landmark, 
  Bike,
  ExternalLink,
  Sparkles
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const NearbyPlacesGrid: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<NearbyCategory | "all">("all");

  const categories: { label: string; value: NearbyCategory | "all"; icon: React.ReactNode }[] = [
    { label: "Všetky výlety a ciele", value: "all", icon: <MapPin className="w-4 h-4" /> },
    { label: "Lyžiarske strediská", value: "lyzovanie", icon: <Snowflake className="w-4 h-4" /> },
    { label: "Turistika a Roháče", value: "turistika", icon: <Mountain className="w-4 h-4" /> },
    { label: "Termálne aquaparky", value: "kupanie", icon: <Waves className="w-4 h-4" /> },
    { label: "Cyklotrasy", value: "cyklotrasy", icon: <Bike className="w-4 h-4" /> },
    { label: "Pamiatky a služby", value: "sluzby", icon: <Landmark className="w-4 h-4" /> },
  ];

  const filteredPlaces = useMemo(() => {
    if (activeCategory === "all") return nearbyPlacesData;
    return nearbyPlacesData.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section className="w-full py-16 bg-background" id="okolie">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <Badge variant="outline" className="px-3 py-1 mb-3 text-xs uppercase bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/30">
            Kam na výlet na Orave
          </Badge>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-foreground">
            Okolie a najlepšie atrakcie
          </h2>
          <p className="mt-3 text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Studená dolina je ideálnym východiskovým bodom pre celoročné aktivity – od alpskej turistiky v Roháčoch cez špičkovú lyžovačku až po relax v termálnych vodách.
          </p>
        </div>

        {/* Category Switcher */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <Button
              key={cat.value}
              variant={activeCategory === cat.value ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveCategory(cat.value)}
              className={
                activeCategory === cat.value
                  ? "bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-full px-4 gap-2"
                  : "rounded-full px-4 gap-2 hover:bg-accent font-medium text-muted-foreground hover:text-foreground"
              }
            >
              {cat.icon}
              {cat.label}
            </Button>
          ))}
        </div>

        {/* Places Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredPlaces.map((place) => (
            <div
              key={place.id}
              className="group rounded-2xl border border-border bg-card p-6 flex flex-col justify-between hover:shadow-lg transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <Badge variant="secondary" className="bg-amber-500/10 text-amber-600 font-bold text-xs uppercase shrink-0">
                    {place.categoryLabel || (
                      place.category === "lyzovanie" ? "Lyžovanie" :
                      place.category === "turistika" ? "Turistika" :
                      place.category === "kupanie" ? "Termálne kúpalisko" :
                      place.category === "cyklotrasy" ? "Cyklotrasy" :
                      "Kultúra a služby"
                    )}
                  </Badge>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-foreground bg-muted px-2.5 py-1 rounded-full shrink-0">
                    <Navigation className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                    <span>{place.distanceText} ({place.travelTimeText})</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-foreground group-hover:text-amber-600 transition-colors">
                  {place.name}
                </h3>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                  {place.description}
                </p>

                {((place.highlights && place.highlights.length > 0) || (place.suitableFor && place.suitableFor.length > 0)) && (
                  <div className="mt-4 pt-3 border-t border-border/60 flex flex-wrap gap-1.5">
                    {(place.highlights || place.suitableFor.map(s => s === 'deti' ? 'Vhodné pre deti' : s === 'pes' ? 'Vhodné so psom' : s === 'dazd' ? 'Kam keď prší' : s === 'leto' ? 'Letná aktivita' : 'Zimná aktivita')).map((h, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1 text-[11px] font-medium bg-muted/60 text-foreground px-2 py-0.5 rounded-md border border-border/40"
                      >
                        <Sparkles className="w-3 h-3 text-amber-600" />
                        {h}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {(place.mapUrl || place.url) && (
                <div className="mt-6 pt-4 border-t border-border/60 flex justify-end">
                  <a
                    href={place.mapUrl || place.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-600 hover:text-amber-700 hover:underline"
                  >
                    Zobraziť na mape
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NearbyPlacesGrid;
