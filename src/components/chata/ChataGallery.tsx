"use client"

import React, { useState, useMemo } from "react";
import { InteractiveBentoGallery, MediaItemType } from "@/components/ui/interactive-bento-gallery";
import { galleryItemsData } from "@/data/chataData";
import { GalleryCategory } from "@/types/chata";
import { Button } from "@/components/ui/button";

export interface ChataGalleryProps {
  title?: string;
  description?: string;
  limit?: number;
}

export const ChataGallery: React.FC<ChataGalleryProps> = ({
  title = "Fotogaléria Chaty Skalnička",
  description = "Nahrubo tesané drevo, teplo krbu v obývačke, kompletne vybavená kuchyňa a obrovská záhrada v náručí roháčskej prírody. Pozrite si zákutia našej chaty.",
  limit,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory | "all">("all");

  const categories: { label: string; value: GalleryCategory | "all" }[] = [
    { label: "Všetky fotografie", value: "all" },
    { label: "Exteriér a záhrada", value: "exterior" },
    { label: "Obývačka a krb", value: "interior" },
    { label: "Spálne a izby", value: "bedroom" },
    { label: "Kuchyňa a jedáleň", value: "kitchen" },
    { label: "Kúpeľne", value: "bathroom" },
    { label: "Okolie a príroda", value: "surroundings" },
  ];

  const filteredMediaItems: MediaItemType[] = useMemo(() => {
    const filtered = selectedCategory === "all"
      ? galleryItemsData
      : galleryItemsData.filter((item) => item.category === selectedCategory);

    const limited = limit ? filtered.slice(0, limit) : filtered;

    return limited.map((item, idx) => ({
      id: item.id,
      type: item.type || "image",
      title: item.title,
      desc: item.alt || item.altText || "",
      url: item.url,
      span: item.span || (idx === 0 ? "col-span-1 sm:col-span-2 row-span-2" : "col-span-1 row-span-1"),
    }));
  }, [selectedCategory, limit]);

  return (
    <section className="w-full py-16 px-4 bg-background" id="galeria-sekcia">
      <div className="max-w-7xl mx-auto">
        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {categories.map((cat) => (
            <Button
              key={cat.value}
              variant={selectedCategory === cat.value ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(cat.value)}
              className={
                selectedCategory === cat.value
                  ? "bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-full px-5"
                  : "rounded-full px-5 hover:bg-accent font-medium text-muted-foreground hover:text-foreground"
              }
            >
              {cat.label}
            </Button>
          ))}
        </div>

        <InteractiveBentoGallery
          mediaItems={filteredMediaItems}
          title={title}
          description={description}
        />
      </div>
    </section>
  );
};

export default ChataGallery;
