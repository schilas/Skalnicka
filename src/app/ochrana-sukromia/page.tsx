import React from "react";
import type { Metadata } from "next";
import { Shield, Lock, Eye, FileText, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Ochrana osobných údajov (GDPR) | Chata Skalnička Orava",
  description:
    "Informácie o spracovaní osobných údajov používateľov na webovej stránke Chata Skalnička v súlade s nariadením GDPR a zákonom o ochrane osobných údajov.",
  alternates: {
    canonical: "/ochrana-sukromia",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="flex flex-col w-full overflow-x-hidden">
      <section className="bg-gradient-to-b from-amber-600/10 via-background to-background pt-24 pb-16 border-b border-border/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center">
          <Badge variant="outline" className="px-3.5 py-1.5 mb-4 text-xs font-bold uppercase tracking-wider bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20">
            Právne informácie & GDPR
          </Badge>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-foreground">
            Ochrana súkromia a osobných údajov
          </h1>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Záleží nám na bezpečnosti Vašich osobných údajov. Nižšie uvádzame podrobné informácie o tom, aké údaje zhromažďujeme, prečo ich spracovávame a aké sú Vaše práva.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <div className="prose prose-amber dark:prose-invert max-w-none space-y-8 text-muted-foreground leading-relaxed">
            <div>
              <h2 className="text-2xl font-black text-foreground mb-4 flex items-center gap-2.5">
                <Shield className="w-6 h-6 text-amber-600" />
                1. Prevádzkovateľ osobných údajov
              </h2>
              <p>
                Prevádzkovateľom webovej stránky a ubytovania <strong>Chata Skalnička</strong> (ďalej len „prevádzkovateľ“) je majiteľ ubytovacieho zariadenia v Studenej doline pri obci Nižná. V prípade otázok ohľadom ochrany osobných údajov nás môžete kontaktovať na e-mailovej adrese: <strong>info@chataskalnicka.sk</strong> alebo telefonicky na čísle uvedenom v sekcii Kontakt.
              </p>
            </div>

            <div className="pt-6 border-t border-border/60">
              <h2 className="text-2xl font-black text-foreground mb-4 flex items-center gap-2.5">
                <Lock className="w-6 h-6 text-amber-600" />
                2. Rozsah a účel spracovania osobných údajov
              </h2>
              <p>
                Osobné údaje spracovávame výhradne v rozsahu nevyhnutnom pre vybavenie Vášho dopytu na pobyt, vypracovanie cenovej kalkulácie, overenie dostupnosti termínu a následnú komunikáciu:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-3">
                <li><strong>Meno a priezvisko:</strong> potrebné pre identifikáciu dopytujúceho hosta a oslovenie v komunikácii.</li>
                <li><strong>E-mailová adresa:</strong> primárny kanál pre odoslanie potvrdzujúceho e-mailu, cenovej ponuky a podmienok pobytu.</li>
                <li><strong>Telefónne číslo (ak je zadané):</strong> slúži na rýchle overenie termínu a operatívnu dohodu pri nástupe na pobyt.</li>
                <li><strong>Údaje o dopytovanom pobyte:</strong> dátum príchodu a odchodu, počet dospelých a detí, prítomnosť domáceho zvieraťa a Vaša poznámka.</li>
              </ul>
              <p className="mt-4">
                Právnym základom spracovania je oprávnený záujem prevádzkovateľa alebo predzmluvné vzťahy (vybavenie dopytu pred uzavretím zmluvy o ubytovaní podľa čl. 6 ods. 1 písm. b) nariadenia GDPR).
              </p>
            </div>

            <div className="pt-6 border-t border-border/60">
              <h2 className="text-2xl font-black text-foreground mb-4 flex items-center gap-2.5">
                <Eye className="w-6 h-6 text-amber-600" />
                3. Doba uchovávania údajov (Retenčná doba)
              </h2>
              <p>
                V súlade s požiadavkou na minimalizáciu údajov uchovávame osobné údaje z dopytového formulára iba po dobu nevyhnutnú na vybavenie Vášho dopytu a vzájomnú komunikáciu.
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-3">
                <li>Ak po odoslaní dopytu <strong>nedôjde k záväznej rezervácii pobytu</strong>, Vaše údaje sú vymazané alebo anonymizované najneskôr do <strong>24 mesiacov</strong> od ukončenia komunikácie.</li>
                <li>Ak dôjde k záväznej rezervácii a pobytu, osobné údaje potrebné na účely účtovníctva a evidencie ubytovaných hostí (zákonom stanovená kniha ubytovaných) uchovávame v súlade s príslušnými daňovými a miestnymi predpismi po dobu stanovenú zákonom.</li>
              </ul>
            </div>

            <div className="pt-6 border-t border-border/60">
              <h2 className="text-2xl font-black text-foreground mb-4 flex items-center gap-2.5">
                <FileText className="w-6 h-6 text-amber-600" />
                4. Vaše práva podľa GDPR
              </h2>
              <p>
                Ako dotknutá osoba máte podľa nariadenia GDPR nasledujúce práva:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-3">
                <li><strong>Právo na prístup k údajom:</strong> môžete požiadať o potvrdenie, či a aké Vaše údaje spracovávame.</li>
                <li><strong>Právo na opravu:</strong> v prípade nesprávnych alebo neaktuálnych údajov máte právo na ich bezodkladnú opravu.</li>
                <li><strong>Právo na výmaz (právo „na zabudnutie“):</strong> ak pominul účel spracovania alebo odvoláte súhlas, môžete požiadať o výmaz Vašich osobných údajov.</li>
                <li><strong>Právo na obmedzenie spracovania a prenosnosť údajov.</strong></li>
                <li><strong>Právo podať sťažnosť:</strong> ak sa domnievate, že pri spracovaní osobných údajov došlo k porušeniu predpisov, máte právo podať sťažnosť na Úrad na ochranu osobných údajov Slovenskej republiky.</li>
              </ul>
            </div>

            <div className="pt-6 border-t border-border/60">
              <h2 className="text-2xl font-black text-foreground mb-4">
                5. Bezpečnosť a sprístupnenie tretím stranám
              </h2>
              <p>
                Vaše osobné údaje sú chránené primeranými technickými a organizačnými opatreniami. Údaje neposkytujeme tretím stranám na marketingové účely, nepredávame ich a neprenášame do tretích krajín mimo EÚ/EHP. K údajom majú prístup výhradne oprávnení administrátori a poskytovatelia technického zabezpečenia webu (webhosting).
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
