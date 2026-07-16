import React from "react";
import type { Metadata } from "next";
import { 
  Flame, 
  Utensils, 
  Wifi, 
  Car, 
  Baby, 
  Trees, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  Tv, 
  Coffee, 
  Dog, 
  HelpCircle
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { AmenityGrid } from "@/components/chata/AmenityGrid";
import { FAQAccordion } from "@/components/chata/FAQAccordion";
import { InquiryForm } from "@/components/chata/InquiryForm";
import { faqData, amenitiesData } from "@/data/chataData";

export const metadata: Metadata = {
  title: "Vybavenie, kuchyňa a záhrada | Chata Skalnička Orava",
  description:
    "Prehľad kompletného vybavenia Chaty Skalnička na Orave: vnútorný krb s drevom v cene, podlahové kúrenie, plne vybavená kuchyňa, WiFi, altánok s grilom a záhrada 1 500 m² s ihriskom.",
  alternates: {
    canonical: "/vybavenie",
  },
};

export default function AmenitiesPage() {
  const amenityFaqs = faqData.filter(
    (item) => item.id === "faq-3" || item.id === "faq-5" || item.id === "faq-9" || item.id === "faq-12"
  );

  return (
    <div className="flex flex-col w-full overflow-x-hidden">
      {/* Header Hero Section */}
      <section className="bg-gradient-to-b from-amber-600/10 via-background to-background pt-24 pb-16 sm:pb-20 border-b border-border/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl text-center">
          <Badge variant="outline" className="px-3.5 py-1.5 mb-4 text-xs font-bold uppercase tracking-wider bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20">
            Zázemie a komfort
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-foreground">
            Nadštandardné vybavenie pre Váš dokonalý relax
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            V Chate Skalnička sme pre Vás pripravili viac ako 40 položiek vybavenia, vďaka ktorým sa u nás budete cítiť hneď ako doma. Od praskajúceho krbu s neobmedzeným palivovým drevom, cez plne vybavenú kuchyňu s rúrou, až po záhradný altánok na opekanie a detské ihrisko na súkromnom pozemku.
          </p>

          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 max-w-4xl mx-auto">
            <div className="bg-card border border-border p-3 rounded-xl shadow-sm flex flex-col items-center justify-center text-center">
              <Flame className="w-6 h-6 text-amber-600 mb-1" />
              <span className="text-xs font-bold text-foreground">Krb a drevo</span>
              <span className="text-[10px] text-muted-foreground">v cene pobytu</span>
            </div>
            <div className="bg-card border border-border p-3 rounded-xl shadow-sm flex flex-col items-center justify-center text-center">
              <Wifi className="w-6 h-6 text-amber-600 mb-1" />
              <span className="text-xs font-bold text-foreground">Rýchle WiFi</span>
              <span className="text-[10px] text-muted-foreground">v celej chate</span>
            </div>
            <div className="bg-card border border-border p-3 rounded-xl shadow-sm flex flex-col items-center justify-center text-center">
              <Utensils className="w-6 h-6 text-amber-600 mb-1" />
              <span className="text-xs font-bold text-foreground">Plná kuchyňa</span>
              <span className="text-[10px] text-muted-foreground">rúra, sporák, riad</span>
            </div>
            <div className="bg-card border border-border p-3 rounded-xl shadow-sm flex flex-col items-center justify-center text-center">
              <Trees className="w-6 h-6 text-amber-600 mb-1" />
              <span className="text-xs font-bold text-foreground">Altánok a gril</span>
              <span className="text-[10px] text-muted-foreground">kotlík na guláš</span>
            </div>
            <div className="bg-card border border-border p-3 rounded-xl shadow-sm flex flex-col items-center justify-center text-center">
              <Baby className="w-6 h-6 text-amber-600 mb-1" />
              <span className="text-xs font-bold text-foreground">Pre deti</span>
              <span className="text-[10px] text-muted-foreground">ihrisko, postieľka</span>
            </div>
            <div className="bg-card border border-border p-3 rounded-xl shadow-sm flex flex-col items-center justify-center text-center">
              <Car className="w-6 h-6 text-amber-600 mb-1" />
              <span className="text-xs font-bold text-foreground">Parkovanie</span>
              <span className="text-[10px] text-muted-foreground">10 áut pri chate</span>
            </div>
          </div>
        </div>
      </section>

      {/* Interaktívny prehľad všetkého vybavenia (AmenityGrid) */}
      <section className="py-16 sm:py-24 bg-background border-b border-border/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <Badge variant="outline" className="px-3 py-1 mb-3 text-xs font-bold uppercase tracking-wider bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20">
              Katalóg vybavenia
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
              Všetko vybavenie prehľadne podľa kategórií
            </h2>
            <p className="mt-3 text-base sm:text-lg text-muted-foreground">
              Filtrujte medzi kategóriami alebo si pozrite kompletný zoznam služieb, ktoré na Vás čakajú.
            </p>
          </div>

          <AmenityGrid />
        </div>
      </section>

      {/* Hlavné piliere vybavenia a komfortu s autentickými fotografiami */}
      <section className="py-16 sm:py-24 bg-muted/30 border-b border-border/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge variant="outline" className="px-3 py-1 mb-3 text-xs font-bold uppercase tracking-wider bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20">
              Kľúčové zóny chaty
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
              V čom je Chata Skalnička výnimočná
            </h2>
            <p className="mt-4 text-base sm:text-lg text-muted-foreground">
              Pozrite si detailnejšie zábery na kuchyňu, celoročné vykurovanie, rozľahlý pozemok a rodinné zázemie.
            </p>
          </div>

          <div className="space-y-16">
            {/* Kuchyňa a varenie */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-card rounded-3xl p-6 sm:p-8 border border-border shadow-md">
              <div className="lg:col-span-6 rounded-2xl overflow-hidden shadow-sm aspect-[16/10] bg-muted">
                <img
                  src="/gallery/kitchen/2026-07-16_22h15_58.png"
                  alt="Plne vybavená kuchyňa Chaty Skalnička so spotrebičmi a jedálňou"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="lg:col-span-6 space-y-4">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="font-semibold text-xs bg-amber-500/10 text-amber-800 dark:text-amber-300">
                    Gastronómia v súkromí
                  </Badge>
                  <span className="text-sm font-bold text-foreground">Kuchyňa a jedáleň</span>
                </div>
                <h3 className="text-2xl font-bold text-foreground">
                  Kuchyňa pripravená na rodinné varenie a pečenie
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Nemusíte so sebou nosiť žiadne kuchynské náčinie ani riad. Naša kuchyňa je plne prispôsobená pre 9 osôb vrátane veľkého jedálenského stola a všetkých moderných spotrebičov na každodennú prípravu jedál.
                </p>
                <div className="pt-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground block mb-2">
                    Spotrebiče a výbava kuchyne:
                  </span>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-foreground">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Elektrický sporák a teplovzdušná rúra</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Veľká chladnička s mrazničkou</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Mikrovlnná rúra a rýchlovarná kanvica</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Kompletná súprava hrncov, tanierov a príborov</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Krb a kúrenie */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-card rounded-3xl p-6 sm:p-8 border border-border shadow-md">
              <div className="lg:col-span-6 lg:order-2 rounded-2xl overflow-hidden shadow-sm aspect-[16/10] bg-muted">
                <img
                  src="/gallery/interior/2026-07-16_22h14_07.png"
                  alt="Vnútorný krb v obývačke Chaty Skalnička a romantické drevené posedenie"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="lg:col-span-6 lg:order-1 space-y-4">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="font-semibold text-xs bg-amber-500/10 text-amber-800 dark:text-amber-300">
                    Celoročný komfort
                  </Badge>
                  <span className="text-sm font-bold text-foreground">Teplo bez starostí</span>
                </div>
                <h3 className="text-2xl font-bold text-foreground">
                  Kombinované kúrenie a romantický krb s drevom v cene
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  V Chate Skalnička sa nemusíte obávať chladu ani v najtuhšej oravskej zime. O stabilnú teplotu sa automaticky stará podlahové kúrenie a radiátory vo všetkých izbách. Krb v obývačke slúži najmä na vytvorenie dokonalej horskej atmosféry.
                </p>
                <div className="pt-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground block mb-2">
                    Vykurovací systém:
                  </span>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-foreground">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Suché palivové drevo bez obmedzení a doplatkov</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Podlahové kúrenie na prízemí</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Samostatné radiátory v podkrovných spálňach</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Vysoký tepelný komfort v lete aj cez zimnú sezónu</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Exteriér, altánok a záhrada */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-card rounded-3xl p-6 sm:p-8 border border-border shadow-md">
              <div className="lg:col-span-6 rounded-2xl overflow-hidden shadow-sm aspect-[16/10] bg-muted">
                <img
                  src="/gallery/surroundings/2026-07-16_22h16_23.png"
                  alt="Záhrada 1 500 m² s detským ihriskom a altánkom pri Chate Skalnička"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="lg:col-span-6 space-y-4">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="font-semibold text-xs bg-amber-500/10 text-amber-800 dark:text-amber-300">
                    Súkromný pozemok 1 500 m²
                  </Badge>
                  <span className="text-sm font-bold text-foreground">Exteriér a detský svet</span>
                </div>
                <h3 className="text-2xl font-bold text-foreground">
                  Altánok s grilom, kotlíkom na guláš a ihrisko pre deti
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Okolo chaty sa rozprestiera veľký trávnatý a čiastočne oplotený pozemok. Kým vy relaxujete na terase alebo pripravujete oravský guláš v zastrešenom altánku s vonkajším krbom, deti sa môžu bezpečne hrať na čerstvom horskom vzduchu.
                </p>
                <div className="pt-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground block mb-2">
                    Záhradné vybavenie:
                  </span>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-foreground">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Zastrešený záhradný altánok na posedenie</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Vonkajší krb, rošt na gril aj kotlík na guláš</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Detské ihrisko so šmýkačkou a hojdačkami</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Priama dostupnosť lesných a poľných ciest</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Parkovanie a domáce zvieratká */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-card rounded-3xl p-6 sm:p-8 border border-border shadow-md">
              <div className="lg:col-span-6 lg:order-2 rounded-2xl overflow-hidden shadow-sm aspect-[16/10] bg-muted">
                <img
                  src="/gallery/exterior/2026-07-16_22h14_38.png"
                  alt="Parkovanie pre 10 áut na súkromnom pozemku pred Chatou Skalnička"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="lg:col-span-6 lg:order-1 space-y-4">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="font-semibold text-xs bg-amber-500/10 text-amber-800 dark:text-amber-300">
                    Služby pre hostí
                  </Badge>
                  <span className="text-sm font-bold text-foreground">Parkovanie & psíci</span>
                </div>
                <h3 className="text-2xl font-bold text-foreground">
                  Parkovanie až pre 10 áut a pobyt so psíkom
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Prístup ku chate je celoročne bezproblémový po udržiavanej asfaltovej ceste. Priamo pred objektom sa nachádza veľkorysé súkromné parkovisko. Malé a vychované domáce zvieratká sú u nás vítané za férový jednorazový poplatok.
                </p>
                <div className="pt-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground block mb-2">
                    Praktické informácie:
                  </span>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-foreground">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Bezplatné parkovanie pre max. 10 osobných áut</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Asfaltová prístupová cesta z Nižnej (odhrňaná v zime)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Pobyt menšieho psíka alebo mačky (15 € / pobyt)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Veľký výbeh okolo chaty a blízkosť lesa</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ k vybaveniu a službám */}
      <section className="py-16 sm:py-24 bg-background border-b border-border/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <FAQAccordion items={amenityFaqs} title="Časté otázky o vybavení a službách" />
        </div>
      </section>

      {/* Dopytová sekcia */}
      <section id="dopyt" className="py-20 sm:py-28 bg-muted/20 scroll-mt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="text-center mb-12">
            <Badge variant="outline" className="px-3 py-1 mb-3 text-xs font-bold uppercase tracking-wider bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20">
              Dopyt po ubytovaní
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
              Oslovilo Vás naše vybavenie? Rezervujte si termín
            </h2>
            <p className="mt-3 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              Vyberte si požadovaný dátum príchodu a odchodu. Po odoslaní dopytu sa Vám obratom ozveme s overením dostupnosti a cenovou ponukou.
            </p>
          </div>

          <InquiryForm />
        </div>
      </section>
    </div>
  );
}
