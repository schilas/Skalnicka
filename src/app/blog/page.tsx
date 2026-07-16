import React from "react";
import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { BlogGrid } from "@/components/chata/BlogGrid";
import { InquiryForm } from "@/components/chata/InquiryForm";
import { blogArticlesData } from "@/data/blogData";

export const metadata: Metadata = {
  title: "Blog a tipy na dovolenku | Chata Skalnička Orava",
  description:
    "Radca a inšpirácie pre vašu dovolenku na Orave. Články o turistike v Roháčoch, lyžovaní v Západných Tatrách, rodinných pobytoch a atrakciách v Studenej doline.",
  alternates: {
    canonical: "/blog",
  },
};

export default function BlogListingPage() {
  return (
    <div className="flex flex-col w-full overflow-x-hidden">
      {/* Header banner */}
      <section className="bg-gradient-to-b from-amber-600/10 via-background to-background pt-24 pb-16 border-b border-border/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl text-center">
          <Badge variant="outline" className="px-3.5 py-1.5 mb-4 text-xs font-bold uppercase tracking-wider bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20">
            Inšpirácie & Tipy na pobyt
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-foreground">
            Blog z Chaty Skalnička
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            Vstúpte do sveta oravskej prírody s našimi praktickými sprievodcami. Prinášame Vám overené tipy na rodinné výlety, nenáročné prechádzky, túry v Roháčoch a rady, ako si naplno užiť dovolenku v drevenej chate s krbom.
          </p>
        </div>
      </section>

      {/* Zoznam článkov (BlogGrid so všetkými článkami) */}
      <section className="py-16 sm:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <BlogGrid articles={blogArticlesData} />
        </div>
      </section>

      {/* Dopytová sekcia */}
      <section id="dopyt" className="py-20 sm:py-28 bg-muted/30 border-t border-border/60 scroll-mt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="text-center mb-12">
            <Badge variant="outline" className="px-3 py-1 mb-3 text-xs font-bold uppercase tracking-wider bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20">
              Ubytovanie na Orave
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
              Prečítali ste si tipy? Poďte ich zažiť naživo
            </h2>
            <p className="mt-3 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              Overte si dostupnosť Chaty Skalnička pre Váš plánovaný termín a užite si pohodlie pri krbe na Orave.
            </p>
          </div>

          <InquiryForm />
        </div>
      </section>
    </div>
  );
}
