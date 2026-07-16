import React from "react";
import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { InquiryForm } from "@/components/chata/InquiryForm";

export const metadata: Metadata = {
  title: "Dopyt na pobyt a overenie termínu | Chata Skalnička Orava",
  description:
    "Odošlite nezáväzný dopyt na pobyt v Chate Skalnička v Studenej doline. Overte si voľné kapacity, ceny a podmienky pre vašu rodinnú dovolenku.",
  alternates: {
    canonical: "/dopyt",
  },
};

export default function InquiryRoutePage() {
  return (
    <div className="flex flex-col w-full overflow-x-hidden">
      <section className="bg-gradient-to-b from-amber-600/10 via-background to-background pt-24 pb-16 border-b border-border/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center">
          <Badge variant="outline" className="px-3.5 py-1.5 mb-4 text-xs font-bold uppercase tracking-wider bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20">
            Overenie dostupnosti
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-foreground">
            Nezáväzný dopyt na ubytovanie
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Vyberte si Váš plánovaný termín príchodu a odchodu, zadajte počet dospelých a detí. Po odoslaní formulára Vám pošleme na e-mail potvrdenie o prijatí a následne vypracujeme presnú cenovú kalkuláciu.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <InquiryForm />
        </div>
      </section>
    </div>
  );
}
