"use client"

import React, { useState } from "react";
import { faqData } from "@/data/chataData";
import { FAQCategory } from "@/types/chata";
import { ChevronDown, HelpCircle, MessageSquare } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export interface FAQAccordionProps {
  items?: any[];
  title?: string;
}

export const FAQAccordion: React.FC<FAQAccordionProps> = ({ items: propItems, title = "Často kladené otázky (FAQ)" }) => {
  const [activeCategory, setActiveCategory] = useState<FAQCategory | "all">("all");
  const [openIds, setOpenIds] = useState<string[]>(["faq-1"]); // Open first question by default

  const categories: { label: string; value: FAQCategory | "all" }[] = [
    { label: "Všetky otázky (13)", value: "all" },
    { label: "Rezervácia a platby", value: "booking" },
    { label: "Pobyt a pravidlá", value: "stay" },
    { label: "Vybavenie a kúrenie", value: "facilities" },
    { label: "Prístup a okolie", value: "surroundings" },
  ];

  const sourceFaqs = propItems || faqData;
  const filteredFaqs = activeCategory === "all"
    ? sourceFaqs
    : sourceFaqs.filter((item) => item.category === activeCategory);

  const toggleAccordion = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section className="w-full py-16 bg-background" id="caste-otazky">
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-10">
          <Badge variant="outline" className="px-3 py-1 mb-3 text-xs uppercase bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/30">
            Dôležité informácie
          </Badge>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-foreground">
            {title}
          </h2>
          <p className="mt-3 text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Všetko, čo potrebujete vedieť pred príchodom na Chatu Skalnička – od kapacity až po vykurovanie a parkovanie.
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
                  ? "bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-full px-4"
                  : "rounded-full px-4 hover:bg-accent font-medium text-muted-foreground hover:text-foreground"
              }
            >
              {cat.label}
            </Button>
          ))}
        </div>

        {/* Accordion list */}
        <div className="space-y-3">
          {filteredFaqs.map((faq) => {
            const isOpen = openIds.includes(faq.id);
            return (
              <div
                key={faq.id}
                className="rounded-2xl border border-border bg-card overflow-hidden transition-colors shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(faq.id)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 gap-4"
                  aria-expanded={isOpen}
                >
                  <span className="font-bold text-base sm:text-lg text-foreground flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-amber-600 shrink-0" />
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-muted-foreground shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-amber-600" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-sm sm:text-base text-muted-foreground border-t border-border/40 leading-relaxed bg-muted/10 animate-in fade-in-50 duration-200">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Contact fallback banner */}
        <div className="mt-12 p-6 rounded-2xl bg-muted/40 border border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-amber-500/10 text-amber-600 hidden sm:block">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-foreground">Nenašli ste odpoveď na svoju otázku?</h4>
              <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                Neváhajte nás kontaktovať priamo e-mailom alebo telefonicky na +421 900 000 000.
              </p>
            </div>
          </div>
          <a href="#kontakt">
            <Button variant="outline" className="border-amber-600/40 text-amber-600 hover:bg-amber-600 hover:text-white font-semibold">
              Prejsť na kontakty
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQAccordion;
