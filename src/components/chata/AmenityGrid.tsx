"use client"

import React, { useState } from "react";
import { amenitiesData } from "@/data/chataData";
import { AmenityCategory } from "@/types/chata";
import { 
  Flame, 
  Utensils, 
  Wifi, 
  Car, 
  Baby, 
  Trees, 
  Check, 
  Sparkles,
  Tv,
  Coffee,
  ShieldCheck,
  Dog,
  HelpCircle
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export interface AmenityGridProps {
  categories?: string[];
}

export const AmenityGrid: React.FC<AmenityGridProps> = ({ categories: propCategories }) => {
  const [activeCategory, setActiveCategory] = useState<AmenityCategory | "all">("all");

  const categories: { label: string; value: AmenityCategory | "all"; icon: React.ReactNode }[] = [
    { label: "Všetko vybavenie", value: "all", icon: <Sparkles className="w-4 h-4" /> },
    { label: "Záhrada a altánok (1 500 m²)", value: "garden", icon: <Trees className="w-4 h-4" /> },
    { label: "Krb a vykurovanie", value: "fireplace", icon: <Flame className="w-4 h-4" /> },
    { label: "Kuchyňa a jedáleň", value: "kitchen", icon: <Utensils className="w-4 h-4" /> },
    { label: "Pre deti a rodiny", value: "kids", icon: <Baby className="w-4 h-4" /> },
    { label: "Parkovanie a prístup", value: "parking", icon: <Car className="w-4 h-4" /> },
    { label: "Ostatné služby", value: "general", icon: <Wifi className="w-4 h-4" /> },
  ];

  const getIconForAmenity = (iconName?: string) => {
    switch (iconName) {
      case "flame": return <Flame className="w-5 h-5 text-amber-600" />;
      case "utensils": return <Utensils className="w-5 h-5 text-amber-600" />;
      case "wifi": return <Wifi className="w-5 h-5 text-amber-600" />;
      case "car": return <Car className="w-5 h-5 text-amber-600" />;
      case "baby": return <Baby className="w-5 h-5 text-amber-600" />;
      case "trees": return <Trees className="w-5 h-5 text-amber-600" />;
      case "tv": return <Tv className="w-5 h-5 text-amber-600" />;
      case "coffee": return <Coffee className="w-5 h-5 text-amber-600" />;
      case "dog": return <Dog className="w-5 h-5 text-amber-600" />;
      case "shield": return <ShieldCheck className="w-5 h-5 text-amber-600" />;
      default: return <Check className="w-5 h-5 text-amber-600" />;
    }
  };

  const filteredAmenities = activeCategory === "all"
    ? amenitiesData
    : amenitiesData.filter((item) => item.category === activeCategory);

  return (
    <section className="w-full py-16 bg-muted/20 border-y border-border/50" id="vybavenie">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <Badge variant="outline" className="px-3 py-1 mb-3 text-xs uppercase bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/30">
            Komfort a zázemie
          </Badge>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-foreground">
            Vybavenie pre dokonalý pobyt
          </h2>
          <p className="mt-3 text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Od vnútorného krbu s palivovým drevom v cene cez obrovský oplotený pozemok až po rýchle WiFi pripojenie a bezplatné parkovanie pre 10 áut.
          </p>
        </div>

        {/* Category switcher */}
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

        {/* Amenities grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {filteredAmenities.map((item) => (
            <div
              key={item.id}
              className={`p-5 rounded-2xl border transition-all ${
                item.isHighlight
                  ? "bg-card border-amber-500/40 shadow-md ring-1 ring-amber-500/20"
                  : "bg-card/90 border-border hover:border-amber-500/30 shadow-sm hover:shadow"
              }`}
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-600">
                  {getIconForAmenity(item.icon)}
                </div>
                {item.isHighlight && (
                  <Badge className="bg-amber-600 text-white text-[10px] uppercase font-bold">
                    Inklúzia v cene
                  </Badge>
                )}
              </div>

              <h3 className="font-bold text-base text-foreground mb-1">{item.name}</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AmenityGrid;
