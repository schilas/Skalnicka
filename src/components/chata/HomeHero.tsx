"use client"

import React from "react";
import { FinancialHero } from "@/components/ui/hero-section";
import { accommodationData } from "@/data/chataData";

export interface HomeHeroProps {
  onOpenInquiry?: () => void;
}

export const HomeHero: React.FC<HomeHeroProps> = ({ onOpenInquiry }) => {
  return (
    <FinancialHero
      title={
        <>
          Útulná drevená chata <span className="text-amber-600 dark:text-amber-500 font-black">Skalnička</span> v srdci Oravy
        </>
      }
      description={`${accommodationData.tagline}. ${accommodationData.shortDescription} Perfektné miesto pre rodinné dovolenky, turistiku v Roháčoch a oddych pri krbe s kapacitou až pre 9 osôb.`}
      buttonText="Overiť voľné termíny"
      buttonLink="#dopyt"
      secondaryButtonText="Pozrieť cenník a vybavenie"
      secondaryButtonLink="#cennik"
      onButtonClick={onOpenInquiry}
      imageUrl1="/gallery/exterior/2026-07-16_22h14_38.png"
      imageUrl2="/gallery/interior/2026-07-16_22h14_07.png"
      ratingBadge={{
        score: accommodationData.ratingValue,
        label: `Fantastické ubytovanie podľa ${accommodationData.ratingCount} overených recenzií`,
      }}
    />
  );
};

export default HomeHero;
