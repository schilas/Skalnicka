import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { 
  Users, 
  BedDouble, 
  BedSingle, 
  Bath, 
  Home, 
  CheckCircle2, 
  Baby, 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  Layers,
  HelpCircle
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RoomCards } from "@/components/chata/RoomCards";
import { FAQAccordion } from "@/components/chata/FAQAccordion";
import { InquiryForm } from "@/components/chata/InquiryForm";
import { accommodationData, roomsData, faqData } from "@/data/chataData";

export const metadata: Metadata = {
  title: "Rozloženie izieb a dispozícia | Chata Skalnička Orava",
  description:
    "Detailné usporiadanie 3 samostatných spální v podkroví, priestrannej obývačky s krbom a 2 kúpeľní v Chate Skalnička na Orave. Celková kapacita 7 pevných lôžok + 2 prístelky + detská postieľka pre 9 osôb.",
  alternates: {
    canonical: "/izby",
  },
};

export default function RoomsPage() {
  const roomFaqs = faqData.filter(
    (item) => item.id === "faq-1" || item.id === "faq-4" || item.id === "faq-9" || item.id === "faq-8"
  );

  return (
    <div className="flex flex-col w-full overflow-x-hidden">
      {/* Header Hero Section */}
      <section className="bg-gradient-to-b from-amber-600/10 via-background to-background pt-24 pb-16 sm:pb-20 border-b border-border/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl text-center">
          <Badge variant="outline" className="px-3.5 py-1.5 mb-4 text-xs font-bold uppercase tracking-wider bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20">
            Dispozícia a ubytovanie
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-foreground">
            Usporiadanie izieb a lôžok pre 9 osôb
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            Chata Skalnička poskytuje komfortné a súkromné zázemie pre rodiny aj skupiny priateľov. K dispozícii máte 3 samostatné nepriechodné spálne v podkroví, veľkorysú obývačku prepojenú s jedálňou a 2 plnohodnotné kúpeľne bez ranných radov.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm font-semibold text-foreground">
            <div className="flex items-center gap-2 bg-card border border-border px-4 py-2.5 rounded-xl shadow-sm">
              <Users className="w-5 h-5 text-amber-600" />
              <span>Celková kapacita: max. 9 hostí</span>
            </div>
            <div className="flex items-center gap-2 bg-card border border-border px-4 py-2.5 rounded-xl shadow-sm">
              <BedDouble className="w-5 h-5 text-amber-600" />
              <span>3 nepriechodné spálne v podkroví</span>
            </div>
            <div className="flex items-center gap-2 bg-card border border-border px-4 py-2.5 rounded-xl shadow-sm">
              <Bath className="w-5 h-5 text-amber-600" />
              <span>2 kúpeľne (vaňa + sprcha) + 2 WC</span>
            </div>
          </div>
        </div>
      </section>

      {/* Rýchly prehľad parametrov dispozícia (PRD Tabuľka 2.4 & 11.3) */}
      <section className="py-12 bg-muted/20 border-b border-border/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6">
            <div className="bg-card p-5 rounded-2xl border border-border/80 shadow-sm text-center">
              <span className="text-3xl sm:text-4xl font-black text-amber-600 block mb-1">7 + 2</span>
              <span className="text-sm font-bold text-foreground block">Lôžok a prísteliek</span>
              <span className="text-xs text-muted-foreground">7 pevných + 2 rozkladacie</span>
            </div>
            <div className="bg-card p-5 rounded-2xl border border-border/80 shadow-sm text-center">
              <span className="text-3xl sm:text-4xl font-black text-amber-600 block mb-1">3</span>
              <span className="text-sm font-bold text-foreground block">Samostatné spálne</span>
              <span className="text-xs text-muted-foreground">Všetky v podkroví (1. posch.)</span>
            </div>
            <div className="bg-card p-5 rounded-2xl border border-border/80 shadow-sm text-center">
              <span className="text-3xl sm:text-4xl font-black text-amber-600 block mb-1">2 + 2</span>
              <span className="text-sm font-bold text-foreground block">Kúpeľne a toalety</span>
              <span className="text-xs text-muted-foreground">Vaňa v podkroví, sprcha prízemie</span>
            </div>
            <div className="bg-card p-5 rounded-2xl border border-border/80 shadow-sm text-center">
              <span className="text-3xl sm:text-4xl font-black text-amber-600 block mb-1">100 %</span>
              <span className="text-sm font-bold text-foreground block">Súkromie pre hostí</span>
              <span className="text-xs text-muted-foreground">Prenájom vždy celej chaty</span>
            </div>
          </div>
        </div>
      </section>

      {/* Komponent RoomCards z nášho dizajnového systému */}
      <section className="py-16 sm:py-24 bg-background border-b border-border/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <RoomCards />
        </div>
      </section>

      {/* Detailný rozpis jednotlivých izieb a miestností s autentickými fotografiami */}
      <section className="py-16 sm:py-24 bg-muted/30 border-b border-border/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge variant="outline" className="px-3 py-1 mb-3 text-xs font-bold uppercase tracking-wider bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20">
              Pôdorys a vybavenie miestností
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
              Spoznajte každú spálňu a spoločné priestory
            </h2>
            <p className="mt-4 text-base sm:text-lg text-muted-foreground">
              Všetky spálne sú navrhnuté tak, aby hosťom poskytovali maximálny pokoj pri spánku s vôňou prírodného dreva. Každá izba má vlastné vykurovanie, úložné priestory a stabilné Wi-Fi pripojenie.
            </p>
          </div>

          <div className="space-y-16">
            {/* Spálňa 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-card rounded-3xl p-6 sm:p-8 border border-border shadow-md">
              <div className="lg:col-span-6 rounded-2xl overflow-hidden shadow-sm aspect-[16/10] bg-muted">
                <img
                  src="/gallery/bedroom/2026-07-16_22h11_59.png"
                  alt="Spálňa 1 - Dvojlôžková podkrovná spálňa s balkónom"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="lg:col-span-6 space-y-4">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="font-semibold text-xs bg-amber-500/10 text-amber-800 dark:text-amber-300">
                    Podkrovie (1. poschodie)
                  </Badge>
                  <span className="text-sm font-bold text-foreground">Kapacita: 2 osoby</span>
                </div>
                <h3 className="text-2xl font-bold text-foreground">
                  Spálňa 1 – Dvojlôžková s balkónom
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Svetlá spálňa s manželskou posteľou z masívneho dreva a kvalitnými matracmi. Z izby je priamy výstup na balkón s výhľadom na okolité lesy a záhradu Studenej doliny.
                </p>
                <div className="pt-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground block mb-2">
                    Lôžka a výbava:
                  </span>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-foreground">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>1× manželská posteľ (180×200 cm)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Súkromný balkón s posedením</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Masívny drevený nábytok a komoda</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Vysokorýchlostné WiFi pripojenie</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Spálňa 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-card rounded-3xl p-6 sm:p-8 border border-border shadow-md">
              <div className="lg:col-span-6 lg:order-2 rounded-2xl overflow-hidden shadow-sm aspect-[16/10] bg-muted">
                <img
                  src="/gallery/bedroom/2026-07-16_22h13_48.png"
                  alt="Spálňa 2 - Trojlôžková izba s prístelkou a drevenými trámami"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="lg:col-span-6 lg:order-1 space-y-4">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="font-semibold text-xs bg-amber-500/10 text-amber-800 dark:text-amber-300">
                    Podkrovie (1. poschodie)
                  </Badge>
                  <span className="text-sm font-bold text-foreground">Kapacita: 3 osoby</span>
                </div>
                <h3 className="text-2xl font-bold text-foreground">
                  Spálňa 2 – Trojlôžková s prístelkou
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Priestranná izba ideálna pre menšiu rodinu alebo trojicu priateľov. Ponúka manželskú posteľ a pohodlnú rozkladaciu prístelku s dĺžkou 190 cm a priestrannými šatníkovými skriňami.
                </p>
                <div className="pt-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground block mb-2">
                    Lôžka a výbava:
                  </span>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-foreground">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>1× manželská posteľ</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>1× plnohodnotná prístelka / pohovka</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Veľká šatníková skriňa na oblečenie</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Tiché umiestnenie s výhľadom do zelene</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Spálňa 3 */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-card rounded-3xl p-6 sm:p-8 border border-border shadow-md">
              <div className="lg:col-span-6 rounded-2xl overflow-hidden shadow-sm aspect-[16/10] bg-muted">
                <img
                  src="/gallery/bedroom/2026-07-16_22h11_59.png"
                  alt="Spálňa 3 - Rodinná spálňa s balkónom a postieľkou"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="lg:col-span-6 space-y-4">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="font-semibold text-xs bg-amber-500/10 text-amber-800 dark:text-amber-300">
                    Podkrovie (1. poschodie)
                  </Badge>
                  <span className="text-sm font-bold text-foreground">Kapacita: 4 osoby</span>
                </div>
                <h3 className="text-2xl font-bold text-foreground">
                  Spálňa 3 – Rodinná spálňa s balkónom
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Najväčšia spálňa v chate určená pre rodiny s deťmi. Obsahuje manželskú posteľ, samostatné jednolôžko, rozkladaciu prístelku a na vyžiadanie bezplatne pripravíme drevenú detskú postieľku.
                </p>
                <div className="pt-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground block mb-2">
                    Lôžka a výbava:
                  </span>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-foreground">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>1× manželská posteľ</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>1× samostatné jednolôžko + 1× prístelka</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Drevená detská postieľka (na požiadanie)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Súkromný balkón s horským vzduchom</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Kúpeľne a toalety */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-card rounded-3xl p-6 sm:p-8 border border-border shadow-md">
              <div className="lg:col-span-6 lg:order-2 rounded-2xl overflow-hidden shadow-sm aspect-[16/10] bg-muted">
                <img
                  src="/gallery/bathroom/2026-07-16_22h15_19.png"
                  alt="Kúpeľňa v Chate Skalnička s vaňou a automatickou práčkou"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="lg:col-span-6 lg:order-1 space-y-4">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="font-semibold text-xs bg-amber-500/10 text-amber-800 dark:text-amber-300">
                    Prízemie aj poschodie
                  </Badge>
                  <span className="text-sm font-bold text-foreground">2 kúpeľne + 2 WC</span>
                </div>
                <h3 className="text-2xl font-bold text-foreground">
                  Hygienické zázemie bez ranného čakania
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Aby bol pobyt komfortný aj pri plnom obsadení 9 osobami, v chate sú k dispozícii dve plnohodnotné kúpeľne. Na poschodí pri spálňach nájdete kúpeľňu s vaňou a práčkou, na prízemí je kúpeľňa so sprchovým kútom.
                </p>
                <div className="pt-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground block mb-2">
                    Hygienický štandard:
                  </span>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-foreground">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Kúpeľňa s vaňou a práčkou (poschodie)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Kúpeľňa so sprchovým kútom (prízemie)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>2× samostatná alebo integrovaná toaleta</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Čisté uteráky, osušky a mydlo v cene</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Spoločenská obývačka */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-card rounded-3xl p-6 sm:p-8 border border-border shadow-md">
              <div className="lg:col-span-6 rounded-2xl overflow-hidden shadow-sm aspect-[16/10] bg-muted">
                <img
                  src="/gallery/interior/2026-07-16_22h14_07.png"
                  alt="Spoločenská obývačka s krbom a jedálňou na prízemí"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="lg:col-span-6 space-y-4">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="font-semibold text-xs bg-amber-500/10 text-amber-800 dark:text-amber-300">
                    Prízemie
                  </Badge>
                  <span className="text-sm font-bold text-foreground">Spoločný priestor</span>
                </div>
                <h3 className="text-2xl font-bold text-foreground">
                  Obývačka s krbom a jedálenským posedením
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Srdcom chaty je na prízemí veľká obývacia izba prepojená s jedálňou a kuchyňou. Praskajúci krb zaručuje neopakovateľnú večernú atmosféru pri spoločných hrách, sledovaní TV alebo posedení pri dobrom jedle.
                </p>
                <div className="pt-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground block mb-2">
                    Vybavenie obývačky:
                  </span>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-foreground">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Vnútorný krb s palivovým drevom v cene</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Veľký jedálenský stôl pre všetkých 9 hostí</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Pohodlná sedacia súprava a televízor</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Priamy výstup na slnečnú terasu a do záhrady</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ k izbám a ubytovaniu */}
      <section className="py-16 sm:py-24 bg-background border-b border-border/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <FAQAccordion items={roomFaqs} title="Časté otázky o kapacite a izbách" />
        </div>
      </section>

      {/* Dopytová sekcia */}
      <section id="dopyt" className="py-20 sm:py-28 bg-muted/20 scroll-mt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="text-center mb-12">
            <Badge variant="outline" className="px-3 py-1 mb-3 text-xs font-bold uppercase tracking-wider bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20">
              Overenie termínu
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
              Vyberte si termín pre Vašu rodinu a priateľov
            </h2>
            <p className="mt-3 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              Vyplňte nezáväzný dopyt v našom kalendári. Obratom Vám potvrdíme dostupnosť všetkých izieb a zašleme presnú kalkuláciu pobytu.
            </p>
          </div>

          <InquiryForm />
        </div>
      </section>
    </div>
  );
}
