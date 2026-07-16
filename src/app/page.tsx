import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { 
  Home as HomeIcon, 
  MapPin, 
  Users, 
  Flame, 
  Trees, 
  Sparkles, 
  CheckCircle2, 
  Calendar, 
  ArrowRight,
  ShieldCheck,
  Star,
  Heart,
  HelpCircle,
  BookOpen
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { HomeHero } from "@/components/chata/HomeHero";
import { RoomCards } from "@/components/chata/RoomCards";
import { AmenityGrid } from "@/components/chata/AmenityGrid";
import { ChataGallery } from "@/components/chata/ChataGallery";
import { ChataPricing } from "@/components/chata/ChataPricing";
import { NearbyPlacesGrid } from "@/components/chata/NearbyPlacesGrid";
import { BlogGrid } from "@/components/chata/BlogGrid";
import { FAQAccordion } from "@/components/chata/FAQAccordion";
import { InquiryForm } from "@/components/chata/InquiryForm";
import { 
  accommodationData, 
  roomsData, 
  amenitiesData, 
  priceSeasonsData, 
  faqData,
  galleryImagesData
} from "@/data/chataData";
import { nearbyPlacesData } from "@/data/nearbyPlacesData";
import { blogArticlesData } from "@/data/blogData";

export const metadata: Metadata = {
  title: "Domov | Chata Skalnička Orava",
  description:
    "Drevená chata Skalnička pri obci Nižná v Studenej doline. Ubytovanie pre rodiny a skupiny až do 9 osôb s krbom, slnečnou terasou a veľkou záhradou 1 500 m².",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <div className="flex flex-col w-full overflow-x-hidden">
      {/* 1. Hero sekcia */}
      <HomeHero />

      {/* 2. Predstavenie chaty (3 hlavné piliere & Úvodný text) */}
      <section className="py-20 sm:py-28 bg-background border-b border-border/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <Badge variant="outline" className="px-3 py-1 mb-4 text-xs font-bold uppercase tracking-wider bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20">
              O ubytovaní
            </Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground">
              Vôňa dreva, teplo krbu a oravský pokoj
            </h2>
            <p className="mt-4 text-lg sm:text-xl text-muted-foreground leading-relaxed">
              {accommodationData.shortDescription}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-card border border-border shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-amber-600/10 text-amber-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Users className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Kapacita 9 osôb v 3 spálňach</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  Perfektné usporiadanie pre dve až tri rodiny s deťmi alebo partiu priateľov. K dispozícii máte 2 spálne v podkroví a 1 spálňu na prízemí s celkovým komfortom.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-border/60 flex items-center gap-2 text-xs font-semibold text-amber-600">
                <CheckCircle2 className="w-4 h-4" />
                <span>2 kúpeľne a 3 toalety</span>
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-card border border-border shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-amber-600/10 text-amber-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Flame className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Spoločenská obývačka s krbom</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  Srdcom chaty je priestranná obývačka spojená s jedálňou a plne vybavenou kuchyňou. Večerné posedenia pri praskajúcom dreve v krbe vytvárajú nezabudnuteľnú atmosféru.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-border/60 flex items-center gap-2 text-xs font-semibold text-amber-600">
                <CheckCircle2 className="w-4 h-4" />
                <span>Smart TV, rýchla Wi-Fi a stolové hry</span>
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-card border border-border shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-amber-600/10 text-amber-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Trees className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Súkromný pozemok 1 500 m²</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  Veľká upravená záhrada s bezpečným priestorom pre detské hry, slnečná terasa s posedením, záhradný gril a ohnisko na opekačku. Súkromie priamo pri lese.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-border/60 flex items-center gap-2 text-xs font-semibold text-amber-600">
                <CheckCircle2 className="w-4 h-4" />
                <span>Parkovanie pre 3–4 autá priamo pri chate</span>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link href="/o-chate">
              <Button variant="outline" className="h-12 px-6 rounded-xl font-bold gap-2 text-foreground border-border hover:bg-muted">
                Zistiť detailné informácie o chate
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Izby a rozloženie (RoomCards) */}
      <section className="py-20 sm:py-28 bg-muted/30 border-b border-border/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <Badge variant="outline" className="px-3 py-1 mb-3 text-xs font-bold uppercase tracking-wider bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20">
                Rozloženie priestorov
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
                Spálne a komfort pre každého hosta
              </h2>
            </div>
            <Link href="/o-chate">
              <Button variant="link" className="text-amber-600 font-bold gap-1.5 p-0 h-auto">
                Pozrieť pôdorys a vybavenie miestností
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          <RoomCards />
        </div>
      </section>

      {/* 4. Vybavenie a benefity (AmenityGrid) */}
      <section id="vybavenie" className="py-20 sm:py-28 bg-background border-b border-border/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <Badge variant="outline" className="px-3 py-1 mb-4 text-xs font-bold uppercase tracking-wider bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20">
              Všetko pre váš komfort
            </Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground">
              Vybavenie chaty Skalnička
            </h2>
            <p className="mt-4 text-base sm:text-lg text-muted-foreground">
              Od plne vybavenej kuchyne s umývačkou riadu cez krb v obývačke až po záhradné posedenie, ohnisko a detské preliezačky v záhrade.
            </p>
          </div>

          <AmenityGrid categories={["Všeobecné", "Kuchyňa", "Vonkajšie priestory a záhrada", "Pre deti"]} />

          <div className="mt-12 text-center">
            <Link href="/o-chate">
              <Button variant="outline" className="h-12 px-6 rounded-xl font-bold gap-2 text-foreground border-border">
                Zobraziť kompletný zoznam 40+ položiek vybavenia
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Galéria (ChataGallery náhľad s Bento štýlom) */}
      <section className="py-20 sm:py-28 bg-muted/20 border-b border-border/60 overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <Badge variant="outline" className="px-3 py-1 mb-3 text-xs font-bold uppercase tracking-wider bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20">
                Fotogaléria
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
                Nahliadnite do Chaty Skalnička
              </h2>
            </div>
            <Link href="/galeria">
              <Button className="bg-amber-600 hover:bg-amber-700 text-white font-bold px-6 h-11 rounded-xl shadow-md gap-2">
                Otvoriť kompletnú galériu
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          <ChataGallery title="" description="" />
        </div>
      </section>

      {/* 6. Cenník (ChataPricing) */}
      <section id="cennik" className="py-20 sm:py-28 bg-background border-b border-border/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <ChataPricing />
          <div className="mt-10 text-center">
            <Link href="/cennik">
              <Button variant="outline" className="h-12 px-6 rounded-xl font-bold gap-2 text-foreground border-border">
                Detailné podmienky cenníka, záloh a storno podmienok
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Okolie a výlety na Orave (NearbyPlacesGrid) */}
      <section className="py-20 sm:py-28 bg-muted/30 border-b border-border/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <Badge variant="outline" className="px-3 py-1 mb-3 text-xs font-bold uppercase tracking-wider bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20">
                Orava a Roháče
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
                Kam na výlet zo Studenej doliny
              </h2>
              <p className="mt-2 text-base text-muted-foreground max-w-2xl">
                Tipy na turistiku, lyžiarske strediská, termálne kúpaliská, historické pamiatky a overené reštaurácie v blízkom okolí.
              </p>
            </div>
            <Link href="/okolie">
              <Button variant="outline" className="h-11 px-5 rounded-xl font-bold gap-2 text-foreground border-border">
                Všetky tipy na výlety a mapy
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          <NearbyPlacesGrid />
        </div>
      </section>

      {/* 8. Blog zóna (BlogGrid s vybranými článkami) */}
      <section className="py-20 sm:py-28 bg-background border-b border-border/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <Badge variant="outline" className="px-3 py-1 mb-3 text-xs font-bold uppercase tracking-wider bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20">
                Inšpirácie a radca
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
                Z nášho blogu o Orave a pobytoch
              </h2>
            </div>
            <Link href="/blog">
              <Button variant="link" className="text-amber-600 font-bold gap-1.5 p-0 h-auto">
                Zobraziť všetky články
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          <BlogGrid articles={blogArticlesData.slice(0, 3)} />
        </div>
      </section>

      {/* 9. Často kladené otázky (FAQAccordion) */}
      <section className="py-20 sm:py-28 bg-muted/20 border-b border-border/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <FAQAccordion items={faqData} title="Často kladené otázky (FAQ)" />
        </div>
      </section>

      {/* 10. Dopytový formulár (Sekcia /#dopyt) */}
      <section id="dopyt" className="py-20 sm:py-28 bg-background scroll-mt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="text-center mb-12">
            <Badge variant="outline" className="px-3 py-1 mb-3 text-xs font-bold uppercase tracking-wider bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20">
              Máte záujem o pobyt?
            </Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground">
              Pošlite nám nezáväzný dopyt
            </h2>
            <p className="mt-3 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              Vyberte si termín, zadajte počet hostí a my Vám v čo najkratšom čase pošleme potvrdenie dostupnosti a presnú cenovú kalkuláciu.
            </p>
          </div>

          <InquiryForm />
        </div>
      </section>
    </div>
  );
}
