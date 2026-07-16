import React from "react";
import type { Metadata } from "next";
import { FileText, CheckCircle2, AlertTriangle, Moon, Dog, ShieldAlert } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Všeobecné obchodné a ubytovacie podmienky | Chata Skalnička Orava",
  description:
    "Všeobecné obchodné a ubytovacie podmienky pre pobyt v Chate Skalnička. Pravidlá ubytovania, nočný kľud, poplatky za zviera, zálohy a storno podmienky.",
  alternates: {
    canonical: "/obchodne-podmienky",
  },
};

export default function TermsPage() {
  return (
    <div className="flex flex-col w-full overflow-x-hidden">
      <section className="bg-gradient-to-b from-amber-600/10 via-background to-background pt-24 pb-16 border-b border-border/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center">
          <Badge variant="outline" className="px-3.5 py-1.5 mb-4 text-xs font-bold uppercase tracking-wider bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20">
            Pravidlá ubytovania
          </Badge>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-foreground">
            Všeobecné ubytovacie a obchodné podmienky
          </h1>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Tieto podmienky upravujú vzájomné práva a povinnosti medzi ubytovateľom Chaty Skalnička a ubytovanými hosťami pre zaistenie príjemného, bezpečného a bezproblémového pobytu.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <div className="prose prose-amber dark:prose-invert max-w-none space-y-8 text-muted-foreground leading-relaxed">
            <div>
              <h2 className="text-2xl font-black text-foreground mb-4 flex items-center gap-2.5">
                <FileText className="w-6 h-6 text-amber-600" />
                1. Úvodné ustanovenia a vznik rezervácie
              </h2>
              <p>
                1.1. Tieto ubytovacie podmienky platia pre prenájom rekreačného objektu Chata Skalnička v Studenej doline pri obci Nižná.
              </p>
              <p className="mt-2">
                1.2. Odoslanie dopytového formulára cez webovú stránku má nezáväzný charakter. Záväzná rezervácia termínu vzniká až po písomnom (e-mailovom) potvrdení voľného termínu zo strany ubytovateľa a pripísaní rezervačnej zálohy (spravidla 30 % – 50 % z celkovej ceny pobytu) na bankový účet ubytovateľa.
              </p>
            </div>

            <div className="pt-6 border-t border-border/60">
              <h2 className="text-2xl font-black text-foreground mb-4 flex items-center gap-2.5">
                <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                2. Nástup na pobyt (Check-in) a odchod (Check-out)
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Nástup na pobyt:</strong> štandardne v čase od <strong>14:00 do 18:00 hod.</strong> v prvý deň pobytu, pokiaľ nebolo vopred dohodnuté inak. Pri príchode je hosť povinný preukázať svoju totožnosť platným preukazom totožnosti za účelom zápisu do knihy ubytovaných.</li>
                <li><strong>Odchod z objektu:</strong> v posledný deň pobytu je potrebné odovzdať chatu do <strong>10:00 hod.</strong> v stave, v akom bola prevzatá (základné upratanie, umytý riad a vysypané smeti).</li>
                <li>Pri prevzatí chaty skladá hosť vratnú kauciu vo výške <strong>150 €</strong>, ktorá slúži ako zábezpeka na prípadné poškodenie majetku alebo stratu kľúčov.</li>
              </ul>
            </div>

            <div className="pt-6 border-t border-border/60">
              <h2 className="text-2xl font-black text-foreground mb-4 flex items-center gap-2.5">
                <Moon className="w-6 h-6 text-amber-600" />
                3. Domáci poriadok a nočný kľud
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>V čase od <strong>22:00 do 06:00 hod.</strong> sú hostia povinní dodržiavať <strong>nočný kľud</strong> v exteriéri aj v okolí chaty s ohľadom na susedné objekty a lesnú zver.</li>
                <li>V celom interiérovom priestore chaty vrátane spální a obývačky platí <strong>prísny zákaz fajčenia</strong> (fajčenie je povolené výhradne v exteriéri s použitím popolníkov).</li>
                <li>V interiérových priestoroch žiadame hostí o používanie domácej obuvi (prezuviek).</li>
                <li>Manipulácia s otvoreným ohňom je povolená len na vyhradenom mieste (vonkajší krb a ohnisko) pri dodržaní všetkých bezpečnostných predpisov.</li>
              </ul>
            </div>

            <div className="pt-6 border-t border-border/60">
              <h2 className="text-2xl font-black text-foreground mb-4 flex items-center gap-2.5">
                <Dog className="w-6 h-6 text-amber-600" />
                4. Pobyt s domácim zvieraťom
              </h2>
              <p>
                Pobyt s malým domácim zvieraťom (psík, mačka) je možný výhradne po predchádzajúcom nahlásení v dopyte za jednorazový poplatok <strong>15 € / pobyt</strong>. Majiteľ zodpovedá za správanie zvieraťa, jeho dohľad na pozemku a bezodkladné odstraňovanie exkrementov zo záhrady. Zviera nesmie spať v posteliach s hosťami.
              </p>
            </div>

            <div className="pt-6 border-t border-border/60">
              <h2 className="text-2xl font-black text-foreground mb-4 flex items-center gap-2.5">
                <ShieldAlert className="w-6 h-6 text-destructive" />
                5. Zodpovednosť za škodu a storno podmienky
              </h2>
              <p>
                5.1. Za všetky škody spôsobené na zariadení a majetku ubytovateľa počas pobytu zodpovedá objednávateľ pobytu. Vzniknutú škodu je nutné ihneď nahlásiť ubytovateľovi.
              </p>
              <p className="mt-2">
                5.2. <strong>Storno pravidlá:</strong> Pri zrušení pobytu viac ako 30 dní pred nástupom sa záloha vracia v plnej výške. Pri zrušení v lehote 15 až 30 dní pred príchodom je storno poplatok 50 % zo zálohy. Pri zrušení menej ako 15 dní pred príchodom uhradená záloha prepadá v prospech ubytovateľa.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
