# Produktové požiadavky: Webová stránka Chata Skalnička

**Produkt:** Prezentačno-obsahový web pre Chatu Skalnička  
**Jazyk produktu:** slovenčina  
**Jazyk obsahu:** slovenčina  
**Dokument:** Product Requirements Document  
**Verzia:** 1.0  
**Dátum:** 11. 7. 2026  
**Stav:** Návrh pre MVP a ďalší rozvoj  
**Primárny cieľ:** prezentácia ubytovania, podpora dôvery, zber dopytov a príprava architektúry na budúce rezervácie

---

## 1. Zhrnutie produktu

Webová stránka pre Chatu Skalnička má slúžiť ako samostatná prezentačná a obsahová platforma pre ubytovanie v Studenej doline pri obci Nižná v okrese Tvrdošín. Produkt má spojiť tri hlavné vrstvy:

1. **prezentáciu chaty** ako konkrétneho ubytovacieho objektu,
2. **lokálneho sprievodcu okolím** pre hostí, ktorí plánujú pobyt na Orave,
3. **jednoduchý dopytový kanál** s možnosťou neskoršieho rozšírenia na plnohodnotné rezervácie.

Stránka nemá byť len statická vizitka. Má používateľovi pomôcť predstaviť si pobyt: ako chata vyzerá, pre koho je vhodná, čo ponúka, koľko stojí, kde sa nachádza, čo sa dá robiť v okolí a ako si pobyt dohodnúť.

Produkt bude od začiatku navrhnutý tak, aby bolo možné v budúcnosti pridať:

- kalendár dostupnosti,
- cenový výpočet podľa termínu,
- online rezerváciu,
- zálohovú platbu,
- administráciu rezervácií,
- automatickú e-mailovú komunikáciu,
- prípadne napojenie na externé ubytovacie platformy.

---

## 2. Zdrojové informácie o objekte

### 2.1 Názov a lokalita

- **Názov objektu:** Chata Skalnička
- **Lokalita:** Nižná, okres Tvrdošín
- **Adresa:** Nižniansky Mlyn, 027 43 Nižná
- **Región:** Orava, Roháče, Severné Slovensko, Oravská Magura
- **GPS:** 49.289843478261, 19.519749283791
- **Prostredie:** medzi lesmi a lúkami oravskej Studenej doliny

### 2.2 Hodnotenie

- **Aktuálne uvádzané hodnotenie:** 9,8 Výnimočné
- **Počet hodnotení:** 13

### 2.3 Kapacita a dispozícia

- **Kapacita:** 7 pevných lôžok + 2 prístelky
- **Celková kapacita uvádzaná v popise:** 9 lôžok vrátane prísteliek
- **Počet spální:** 3
- **Kúpeľne:** 2 kúpeľne
- **Toalety:** 2 toalety
- **Detská postieľka:** áno, na vyžiadanie do ktorejkoľvek spálne

### 2.4 Izby

| Izba | Kapacita | Vybavenie | Poznámka |
|---|---:|---|---|
| Dvojlôžková izba | 2 lôžka | manželská posteľ | štandardná spálňa |
| Trojlôžková izba s prístelkou | 2 lôžka + 1 prístelka | manželská posteľ, prístelka, WiFi, balkón | prístelka je pohovka s dĺžkou 190 cm |
| Trojlôžková izba s postieľkou a prístelkou | 3 lôžka + 1 prístelka | manželská posteľ, jednolôžková posteľ, rozkladacia posteľ, WiFi, balkón | vhodné pre rodinu s dieťaťom |

### 2.5 Hlavné vybavenie

- WiFi v celom objekte
- krb / kachle
- radiátory
- podlahové kúrenie
- televízor
- gauč
- jedálenské posedenie
- elektrický sporák
- elektrická rúra
- mikrovlnná rúra
- rýchlovarná kanvica
- chladnička
- mraznička
- sprchovací kút
- vaňa
- práčka
- uteráky
- žehlička
- detská postieľka

### 2.6 Exteriér a areál

- čiastočne oplotený pozemok s výmerou 1500 m²
- terasa
- altánok
- vonkajšie posedenie
- vonkajší krb
- gril
- kotlík
- ohnisko
- hojdačka
- preliezky
- šmýkačka
- detské ihrisko
- futbalová bránka
- parkovanie pri objekte
- oplotené parkovisko
- kapacita parkovania až 10 áut

### 2.7 Domáce zvieratá

- malé domáce zviera je povolené za poplatok
- poplatok: 15 € / pobyt

### 2.8 Ceny

| Obdobie | Cena | Minimálny pobyt |
|---|---:|---:|
| Celoročne, 4. 1. až 22. 12., piatok až sobota | 150 € / objekt / noc | 2 noci |
| Celoročne, 4. 1. až 22. 12., nedeľa až štvrtok | 125 € / objekt / noc | 3 noci |
| Vianočný pobyt, 23. 12. až 26. 12. | 180 € / objekt / noc | 3 noci |
| Silvester, 27. 12. až 3. 1. | 300 € / objekt / noc | 3 noci |
| Veľkonočný pobyt, 3. 4. až 6. 4. | 180 € / objekt / noc | 3 noci |

**V cene je zahrnuté:** rekreačný poplatok, detská postieľka, drevo do krbu, parkovanie, posteľná bielizeň.  
**Doplatok na mieste:** domáce zviera 15 € / pobyt.

### 2.9 Dostupnosť služieb v okolí

- potraviny: 2 200 m
- reštaurácia: 2 200 m
- autobusová zastávka: 2 000 m
- vlaková stanica: 2 500 m

### 2.10 Fotografie zo zdrojového exportu

Fotografie musia byť v produkte použité s dôrazom na vizuálny predaj atmosféry chaty a okolia.

| Názov obrázka | URL |
|---|---|
| Chata Skalnička v lete | https://cdn.megau.eu/imageresizer/width=3840,height=2560,quality=75,fit=crop,format=auto/https://cdn.megau.eu/accommodations/12550/images/a12550-chata-skalnicka-20250721-173932-4581.jpg |
| Chata Skalnička 821555 | https://cdn.megau.eu/imageresizer/width=3840,height=2560,quality=75,fit=crop,format=auto/https://cdn.megau.eu/accommodations/12550/images/a12550-chata-skalnicka-20250721-173932-2741.jpg |
| Chata Skalnička 821559 | https://cdn.megau.eu/imageresizer/width=3840,height=2560,quality=75,fit=crop,format=auto/https://cdn.megau.eu/accommodations/12550/images/a12550-chata-skalnicka-20250721-174531-4815.jpg |
| Exteriér, Chata Skalnička | https://cdn.megau.eu/imageresizer/width=3840,height=2560,quality=75,fit=crop,format=auto/https://cdn.megau.eu/accommodations/12550/images/a12550-chata-skalnicka-20250331-203155-6920.jpg |

---

## 3. Produktová vízia

Chata Skalnička má byť prezentovaná ako útulné, praktické a dôveryhodné ubytovanie v prírode na Orave, vhodné pre rodiny s deťmi, menšie skupiny, páry a hostí s malým psom.

Produkt má používateľovi rýchlo odpovedať na otázky:

- Je chata vhodná pre našu skupinu?
- Ako vyzerá interiér, exteriér a okolie?
- Koľko ľudí sa tam zmestí?
- Aké vybavenie má kuchyňa, izby, kúpeľne a vonkajší priestor?
- Je vhodná pre deti?
- Môžeme prísť so psom?
- Koľko stojí pobyt?
- Ako ďaleko sú potraviny, reštaurácia a doprava?
- Čo sa dá robiť v okolí?
- Ako sa môžem opýtať na termín?

Produkt má zároveň vytvárať obsahový základ pre SEO, blog a lokálne tipy, aby web získaval návštevnosť aj cez vyhľadávanie tém ako pobyt na Orave, chata pri Roháčoch, ubytovanie pre rodiny na Orave, chata so psom Orava alebo víkendový pobyt v prírode.

---

## 4. Hlavné produktové ciele

### 4.1 Obchodné ciele

- zvýšiť počet priamych dopytov mimo externých ubytovacích portálov,
- znížiť závislosť od sprostredkovateľských platforiem,
- vytvoriť samostatnú značku Chaty Skalnička,
- podporiť dôveru cez transparentné informácie, fotografie, ceny a pravidlá,
- pripraviť technický základ pre budúci rezervačný systém,
- získať organickú návštevnosť cez obsah o okolí a blog.

### 4.2 Používateľské ciele

- rýchlo pochopiť, či je chata vhodná pre konkrétny pobyt,
- vidieť dostatok fotografií a praktických informácií,
- nájsť jasný cenník,
- zistiť pravidlá pre deti, psov, parkovanie a minimálny pobyt,
- nájsť aktivity a zaujímavosti v okolí,
- jednoducho odoslať dopyt na termín.

### 4.3 Marketingové ciele

- komunikovať chatu ako pokojné ubytovanie v prírode, nie ako anonymný objekt,
- ukázať sezónnu hodnotu pobytu: leto, zima, rodinný víkend, pobyt s priateľmi,
- využiť silné vizuály exteriéru, drevenej chaty, krbu, terasy, záhrady a okolitej prírody,
- vytvoriť obsah pre vyhľadávače bez preplnenia stránky kľúčovými slovami,
- motivovať používateľa na kontakt cez prirodzené výzvy k akcii.

---

## 5. Cieľové skupiny

### 5.1 Rodiny s deťmi

**Potreby:** bezpečný priestor, detské vybavenie, možnosť varenia, exteriér na hranie, praktické informácie.  
**Relevantné benefity:** detská postieľka, hojdačka, šmýkačka, preliezky, detské ihrisko, veľký pozemok, kuchyňa, dve kúpeľne.

### 5.2 Skupiny priateľov

**Potreby:** spoločenský priestor, grilovanie, altánok, ohnisko, dostatok lôžok, parkovanie.  
**Relevantné benefity:** 9 miest vrátane prísteliek, krb, vonkajší krb, gril, kotlík, 10 parkovacích miest.

### 5.3 Páry

**Potreby:** pokoj, súkromie, príroda, atmosféra, krb, výlety v okolí.  
**Relevantné benefity:** drevená chata, lesy a lúky, krb, terasa, Studená dolina, Orava.

### 5.4 Hostia s malým psom

**Potreby:** jasné pravidlá, poplatok, vhodné okolie, bezpečnosť pozemku.  
**Relevantné benefity:** malé zviera povolené za poplatok, čiastočne oplotený pozemok, prírodné okolie.

### 5.5 Turisti a cyklisti

**Potreby:** lokalita, dostupnosť výletov, parkovanie, sušenie vecí, blogové tipy, sezónne odporúčania.  
**Relevantné benefity:** Orava, Roháče, Oravská Magura, poloha v prírodnom prostredí.

---

## 6. Pozicioning a hodnotová ponuka

### 6.1 Hlavná pozícia produktu

Chata Skalnička je útulná drevená chata v Studenej doline na Orave, vhodná pre rodiny, menšie skupiny a páry, ktoré hľadajú pokojné miesto v prírode s plnohodnotným vybavením, veľkým exteriérom a možnosťou výletov v okolí.

### 6.2 Hlavný claim

**Oddych, krb a priestor pre spoločné chvíle v srdci oravskej prírody.**

### 6.3 Alternatívne claimy

- **Chata v Studenej doline pre rodiny, priateľov a pokojný víkend na Orave.**
- **Útulná drevená chata pri Nižnej, kde sa stretáva ticho lesa, vôňa dreva a pohodlie domova.**
- **Pobyt na Orave s krbom, záhradou, terasou a výletmi na dosah.**

### 6.4 Tonalita komunikácie

Komunikácia má byť:

- prirodzená,
- slovenská,
- dôveryhodná,
- mierne emotívna,
- praktická,
- bez prehnaných reklamných fráz,
- vhodná pre rodiny aj dospelých hostí.

Príklad tónu:

> Chata Skalnička je miesto, kde si ráno vychutnáte kávu na terase, cez deň vyrazíte do prírody a večer sa vrátite ku krbu, grilu alebo kotlíku v altánku.

---

## 7. Rozsah produktu

### 7.1 MVP, prvá verzia

MVP musí obsahovať:

- domovskú stránku,
- detail chaty,
- galériu,
- cenník,
- stránku okolia,
- blogový modul,
- kontaktnú stránku,
- dopytový formulár,
- základnú SEO optimalizáciu,
- responzívny dizajn,
- základnú analytiku,
- administráciu obsahu alebo technicky jednoducho editovateľný obsah.

### 7.2 Verzia 1.1

Rozšírenie po MVP:

- sekcia FAQ,
- referencie hostí,
- rozšírená mapa okolia,
- kategórie blogu,
- sezónne landing pages,
- možnosť označiť tipy v okolí podľa vhodnosti pre deti, psa, dážď, zimu alebo turistiku,
- základný dostupnostný kalendár bez priamej rezervácie.

### 7.3 Budúca verzia s rezerváciami

Rezervačná verzia môže obsahovať:

- online kalendár dostupnosti,
- výpočet ceny podľa termínu a počtu nocí,
- pravidlá minimálneho pobytu,
- vytvorenie rezervácie,
- potvrdenie rezervácie majiteľom,
- platbu zálohy,
- storno podmienky,
- automatické e-maily,
- administráciu rezervácií,
- blokovanie termínov,
- export alebo synchronizáciu kalendára.

### 7.4 Mimo rozsahu MVP

MVP nebude obsahovať:

- online platby,
- plne automatické potvrdenie rezervácie,
- napojenie na Booking, Airbnb alebo iné platformy,
- zákaznícky účet,
- správu viacerých ubytovacích objektov,
- viacjazyčnosť,
- dynamický cenový algoritmus,
- vernostný program.

---

## 8. Informačná architektúra

### 8.1 Hlavné menu

Navrhované menu pre MVP:

1. Domov
2. Chata
3. Galéria
4. Cenník
5. Okolie
6. Blog
7. Kontakt

Neskôr doplniť:

8. Dostupnosť
9. Rezervácia

### 8.2 Štruktúra stránok

| Stránka | URL návrh | Účel |
|---|---|---|
| Domov | `/` | rýchle predstavenie chaty, hlavné benefity, CTA |
| Chata | `/chata` | detailný opis objektu, izieb, vybavenia a pravidiel |
| Galéria | `/galeria` | vizuálna prezentácia interiéru, exteriéru a okolia |
| Cenník | `/cennik` | ceny, minimálne pobyty, doplatky, čo je v cene |
| Okolie | `/okolie` | výlety, služby, mapa, kategórie miest |
| Blog | `/blog` | články, itineráre, sezónne tipy |
| Detail článku | `/blog/nazov-clanku` | obsahový článok s interným prelinkovaním |
| Kontakt | `/kontakt` | dopytový formulár, kontaktné údaje, mapa |
| FAQ | `/faq` | často kladené otázky, môže byť aj sekcia v Chata alebo Kontakt |
| Dostupnosť, budúcnosť | `/dostupnost` | kalendár dostupnosti |
| Rezervácia, budúcnosť | `/rezervacia` | rezervačný tok |

---

## 9. Používateľské scenáre

### 9.1 Rodina hľadá víkendový pobyt

1. Používateľ príde na domovskú stránku.
2. Vidí hlavnú fotku, kapacitu, lokalitu a vhodnosť pre rodiny.
3. Prejde na detail chaty.
4. Skontroluje izby, detskú postieľku, kúpeľne a exteriér.
5. Otvorí cenník.
6. Vyplní dopyt na termín.

### 9.2 Skupina priateľov hľadá chatu s grilom

1. Používateľ hľadá chatu na Orave pre skupinu.
2. Na stránke vidí kapacitu až 9 miest vrátane prísteliek.
3. Skontroluje vonkajší krb, gril, kotlík, altánok a parkovanie.
4. Pozrie galériu.
5. Odošle dopyt.

### 9.3 Pár hľadá pokojný pobyt v prírode

1. Používateľ číta blogový článok o víkende na Orave.
2. Z článku prejde na Chatu Skalnička.
3. Zaujme ho krb, terasa, prírodné prostredie a zimná atmosféra.
4. Skontroluje cenu počas pracovných dní.
5. Pošle dopyt.

### 9.4 Hosť chce prísť so psom

1. Používateľ hľadá informáciu o domácich zvieratách.
2. Na stránke nájde jasné pravidlo: malé zviera povolené za poplatok 15 € / pobyt.
3. Vo formulári označí, že príde so zvieraťom.
4. Majiteľ dostane túto informáciu v dopyte.

### 9.5 Budúca rezervácia

1. Používateľ vyberie dátum príchodu a odchodu.
2. Systém skontroluje dostupnosť a minimálny počet nocí.
3. Systém vypočíta cenu.
4. Používateľ zadá kontaktné údaje.
5. Rezervácia sa odošle na potvrdenie.
6. Majiteľ rezerváciu potvrdí alebo odmietne.

---

## 10. Požiadavky na domovskú stránku

### 10.1 Účel

Domovská stránka má do niekoľkých sekúnd vysvetliť, čo je Chata Skalnička, kde sa nachádza, pre koho je vhodná a prečo má používateľ pokračovať ďalej.

### 10.2 Povinný obsah

- hero sekcia s veľkou fotografiou chaty alebo exteriéru,
- názov Chata Skalnička,
- hlavný claim,
- lokalita Nižná, okres Tvrdošín, Orava,
- hodnotenie 9,8 Výnimočné a 13 hodnotení, pokiaľ je možné ho právne a technicky používať,
- kapacita 7 lôžok + 2 prístelky,
- 3 spálne,
- 2 kúpeľne,
- WiFi,
- krb,
- veľký pozemok 1500 m²,
- vhodné pre rodiny, skupiny a páry,
- malé zviera povolené za poplatok,
- CTA tlačidlo: `Opýtať sa na termín`,
- sekundárne CTA: `Pozrieť chatu`,
- sekcia hlavných benefitov,
- náhľad galérie,
- krátky náhľad cenníka,
- náhľad okolia,
- náhľad blogu,
- dopytová alebo kontaktná sekcia.

### 10.3 Odporúčané rozloženie

1. Hero sekcia
2. Rýchle fakty
3. Prečo si vybrať Chatu Skalnička
4. Fotogaléria, náhľad
5. Detail ubytovania, stručne
6. Exteriér a vybavenie pre deti
7. Cenník, stručne
8. Okolie a tipy na pobyt
9. Blogové články
10. Dopytový formulár alebo CTA blok

### 10.4 Akceptačné kritériá

- Používateľ na mobile aj desktope vidí v prvej obrazovke názov, lokalitu, hlavnú fotku a CTA.
- Kapacita, počet spální a cena od sú viditeľné bez nutnosti čítať celý text.
- CTA na dopyt je dostupné minimálne v hero sekcii, v strede stránky a v pätičke.
- Stránka neobsahuje slepé odkazy na rezerváciu, pokiaľ rezervácia nie je implementovaná.
- Všetok používateľský text je v slovenčine.

---

## 11. Požiadavky na stránku Chata

### 11.1 Účel

Stránka Chata je hlavný produktový detail. Má používateľovi poskytnúť praktické aj atmosférické informácie o objekte.

### 11.2 Povinné sekcie

- úvodný opis chaty,
- rýchly prehľad parametrov,
- detailná dispozícia,
- izby a lôžka,
- kuchyňa,
- spoločenský priestor,
- kúpeľne,
- exteriér,
- vybavenie pre deti,
- pravidlá pre zvieratá,
- parkovanie,
- kúrenie a sezónne využitie,
- WiFi a praktické vybavenie,
- CTA na dopyt.

### 11.3 Rýchly prehľad

| Parameter | Hodnota |
|---|---|
| Kapacita | 7 lôžok + 2 prístelky |
| Spálne | 3 |
| Kúpeľne | 2 |
| Toalety | 2 |
| Internet | WiFi |
| Kúrenie | krb, radiátory, podlahové kúrenie |
| Pozemok | čiastočne oplotený, 1500 m² |
| Zvieratá | malé zviera za poplatok |
| Parkovanie | 10 miest pri objekte |

### 11.4 Akceptačné kritériá

- Každá izba má uvedený počet lôžok a typy postelí.
- Používateľ vie zistiť, kde sú kúpeľne a čo obsahujú.
- Vybavenie je rozdelené podľa logických kategórií, nie v jednom dlhom zozname.
- Pravidlo pre zviera a poplatok sú jasne uvedené.
- Sekcia obsahuje CTA na dopyt po termíne.

---

## 12. Požiadavky na galériu

### 12.1 Účel

Galéria má vytvárať dôveru a predávať atmosféru pobytu. Fotky musia pomôcť používateľovi predstaviť si interiér, exteriér a sezónne využitie chaty.

### 12.2 Kategórie galérie

- Exteriér
- Interiér
- Spálne
- Kuchyňa
- Kúpeľne
- Terasa a altánok
- Deti a záhrada
- Okolie
- Leto
- Zima

### 12.3 Funkčné požiadavky

| ID | Požiadavka | Priorita |
|---|---|---|
| GAL-001 | Galéria zobrazí fotografie v responzívnej mriežke. | Povinné |
| GAL-002 | Fotografie bude možné otvoriť vo väčšom náhľade. | Povinné |
| GAL-003 | Každá fotografia bude mať alternatívny text v slovenčine. | Povinné |
| GAL-004 | Galéria umožní filtrovanie podľa kategórie. | Odporúčané |
| GAL-005 | Hlavná fotografia bude označená ako hero image. | Povinné |
| GAL-006 | Fotografie budú optimalizované pre rýchle načítanie. | Povinné |

### 12.4 Akceptačné kritériá

- Galéria sa správne zobrazuje na mobile, tablete aj desktope.
- Používateľ vie otvoriť fotografiu bez opustenia stránky.
- Obrázky majú alt texty vhodné pre SEO aj prístupnosť.
- Web nepoužíva obrázky v plnej veľkosti bez optimalizácie.

---

## 13. Požiadavky na cenník

### 13.1 Účel

Cenník má byť transparentný, zrozumiteľný a pripravený na budúce napojenie na cenový výpočet.

### 13.2 Povinný obsah

- ceny podľa obdobia,
- minimálny počet nocí,
- čo je zahrnuté v cene,
- doplatky na mieste,
- poplatok za domáce zviera,
- poznámka k presnej kalkulácii cez dopyt,
- CTA na odoslanie termínu.

### 13.3 Cenová tabuľka pre MVP

| Obdobie | Cena | Minimálny pobyt |
|---|---:|---:|
| Piatok až sobota, 4. 1. až 22. 12. | 150 € / objekt / noc | 2 noci |
| Nedeľa až štvrtok, 4. 1. až 22. 12. | 125 € / objekt / noc | 3 noci |
| Vianoce, 23. 12. až 26. 12. | 180 € / objekt / noc | 3 noci |
| Silvester, 27. 12. až 3. 1. | 300 € / objekt / noc | 3 noci |
| Veľká noc, 3. 4. až 6. 4. | 180 € / objekt / noc | 3 noci |

### 13.4 Budúca pripravenosť

Cenník musí byť technicky navrhnutý tak, aby sa neskôr dal prepojiť na:

- sezónne obdobia,
- výpočet počtu nocí,
- pravidlá minimálneho pobytu,
- špeciálne obdobia,
- doplnkové poplatky,
- budúci rezervačný kalendár.

### 13.5 Akceptačné kritériá

- Používateľ vidí ceny bez nutnosti kontaktovať majiteľa.
- Minimálny počet nocí je uvedený pri každej cene.
- Doplatok za zviera je jasne označený.
- Cenník nevyvoláva dojem okamžitej online rezervácie, pokiaľ táto funkcia neexistuje.

---

## 14. Požiadavky na stránku Okolie

### 14.1 Účel

Stránka Okolie má rozšíriť hodnotu webu z prezentácie ubytovania na lokálneho sprievodcu. Používateľ má vidieť, že pobyt nie je len o chate, ale aj o aktivitách, výletoch, službách a regióne.

### 14.2 Povinný obsah z dostupných dát

- lokalita Nižná, okres Tvrdošín,
- región Orava, Roháče, Severné Slovensko, Oravská Magura,
- prírodné prostredie Studenej doliny,
- vzdialenosť k potravinám,
- vzdialenosť k reštaurácii,
- vzdialenosť k autobusovej zastávke,
- vzdialenosť k vlakovej stanici,
- mapa alebo odkaz na mapu podľa GPS.

### 14.3 Typy miest a tipov v okolí

Keď budú doplnené konkrétne miesta, musia sa dať zaradiť do týchto kategórií:

- turistika,
- cyklotrasy,
- výlety s deťmi,
- výlety so psom,
- lyžovanie,
- kúpanie,
- reštaurácie,
- kaviarne,
- potraviny a praktické služby,
- kultúra a pamiatky,
- tipy do dažďa,
- zimné aktivity,
- letné aktivity.

### 14.4 Štruktúra karty miesta

Každé miesto v okolí musí mať tieto polia:

| Pole | Popis |
|---|---|
| Názov | názov miesta alebo aktivity |
| Kategória | turistika, jedlo, deti, zima a podobne |
| Krátky opis | 1 až 3 vety |
| Vzdialenosť | v kilometroch alebo metroch |
| Čas dopravy | autom, pešo alebo bicyklom |
| Vhodné pre | deti, pes, kočík, dážď, zima, leto |
| Fotografia | voliteľná, ale odporúčaná |
| Mapa | odkaz na navigáciu |
| Sezóna | celoročne, leto, zima |
| Náročnosť | ľahká, stredná, náročná |

### 14.5 Akceptačné kritériá

- Stránka Okolie neobsahuje vymyslené konkrétne miesta bez validácie.
- Základné služby v okolí sú uvedené podľa dostupných dát.
- Miesta sú pripravené ako editovateľný obsah, nie natvrdo v kóde.
- Používateľ vie filtrovať alebo aspoň rozlišovať tipy podľa typu aktivity.

---

## 15. Požiadavky na blog

### 15.1 Účel

Blog má podporovať SEO, pomáhať s plánovaním pobytu a prirodzene privádzať používateľov k dopytu na ubytovanie.

### 15.2 Odporúčané kategórie blogu

- Tipy na výlety
- Rodinný pobyt
- Pobyt so psom
- Sezónne pobyty
- Orava a Roháče
- Praktické rady
- Víkendové itineráre
- Čo robiť, keď prší

### 15.3 Odporúčané články pre prvú fázu

| Názov článku | Účel |
|---|---|
| Víkend na Orave: ako si naplánovať pobyt v Chate Skalnička | základný itinerár a predaj pobytu |
| Čo robiť v okolí Nižnej počas rodinného pobytu | rodinné SEO a praktický obsah |
| Zimný pobyt na chate s krbom v Studenej doline | sezónny predaj zimných termínov |
| Letný pobyt na chate: gril, terasa a výlety po Orave | sezónny predaj letných pobytov |
| Chata so psom na Orave: čo vedieť pred pobytom | segment hostí so psom |
| Čo si vziať so sebou na pobyt na chate | praktický obsah a dôvera |
| Pobyt s deťmi na chate: čo ponúka Chata Skalnička | rodiny s deťmi |
| Studená dolina a Orava: prečo sem prísť aspoň na víkend | lokalitný článok |

### 15.4 Štruktúra článku

Každý blogový článok musí obsahovať:

- titulok,
- meta titulok,
- meta popis,
- úvod,
- obsahové sekcie s nadpismi H2 a H3,
- relevantné interné odkazy,
- CTA blok na dopyt,
- odporúčané súvisiace články,
- dátum publikácie,
- dátum poslednej úpravy,
- kategóriu,
- hlavný obrázok,
- alt text obrázka.

### 15.5 Akceptačné kritériá

- Blogový článok sa dá publikovať, upraviť a skryť.
- Každý článok má SEO titulok a popis.
- Každý článok obsahuje CTA na dopyt alebo detail chaty.
- Blog funguje aj bez toho, aby bol spustený rezervačný systém.

---

## 16. Požiadavky na kontakt a dopytový formulár

### 16.1 Účel

Kontakt a dopytový formulár majú nahradiť online rezerváciu v MVP. Používateľ neobjednáva pobyt automaticky, ale pošle majiteľovi konkrétny záujem o termín.

### 16.2 Povinné polia formulára

| Pole | Typ | Povinné |
|---|---|---|
| Meno a priezvisko | text | áno |
| E-mail | e-mail | áno |
| Telefón | text | odporúčané |
| Dátum príchodu | dátum | áno |
| Dátum odchodu | dátum | áno |
| Počet dospelých | číslo | áno |
| Počet detí | číslo | nie |
| Domáce zviera | áno / nie | áno |
| Správa | textové pole | nie |
| Súhlas so spracovaním osobných údajov | checkbox | áno |

### 16.3 Logika formulára

- Dátum odchodu nesmie byť pred dátumom príchodu.
- Počet osôb nesmie presiahnuť kapacitu 9 miest bez upozornenia.
- Pri označení domáceho zvieraťa sa zobrazí informácia o poplatku 15 € / pobyt a pravidle malého zvieraťa.
- Po odoslaní formulára sa používateľovi zobrazí potvrdenie.
- Majiteľ dostane e-mail so všetkými údajmi.
- Používateľ dostane potvrdzovací e-mail, ak bude táto funkcia v MVP zahrnutá.

### 16.4 Text potvrdenia

> Ďakujeme za dopyt. Vašu správu sme prijali a ozveme sa Vám s potvrdením dostupnosti a ceny pre vybraný termín.

### 16.5 Akceptačné kritériá

- Formulár validuje povinné polia.
- Používateľ dostane jasnú spätnú väzbu po odoslaní.
- Majiteľ dostane dopyt v čitateľnom formáte.
- Formulár obsahuje súhlas so spracovaním osobných údajov.
- Systém nesľubuje potvrdenú rezerváciu, iba prijatie dopytu.

---

## 17. Požiadavky na FAQ

FAQ môže byť samostatná stránka alebo súčasť detailu chaty a kontaktu.

### 17.1 Odporúčané otázky

- Koľko osôb sa môže ubytovať v Chate Skalnička?
- Je možné prísť so psom?
- Je chata vhodná pre deti?
- Je v chate WiFi?
- Je pri chate parkovanie?
- Je pozemok oplotený?
- Čo je zahrnuté v cene?
- Aký je minimálny počet nocí?
- Ako funguje dopyt na termín?
- Je rezervácia potvrdená hneď po odoslaní formulára?
- Sú v chate uteráky a posteľná bielizeň?
- Je možné používať gril alebo kotlík?
- Ako ďaleko sú potraviny a reštaurácia?

### 17.2 Akceptačné kritériá

- FAQ odpovede sú krátke a konkrétne.
- FAQ neobsahuje informácie, ktoré sú v rozpore s detailom chaty alebo cenníkom.
- FAQ sa dá rozšíriť bez zásahu do hlavného dizajnu.

---

## 18. Funkčné požiadavky

### 18.1 Navigácia

| ID | Požiadavka | Priorita | Akceptačné kritérium |
|---|---|---|---|
| NAV-001 | Web musí mať hlavné menu s odkazmi na hlavné stránky. | Povinné | Menu je dostupné na desktope aj mobile. |
| NAV-002 | Mobilné menu musí byť použiteľné jednou rukou. | Povinné | Používateľ vie otvoriť a zatvoriť menu na mobile. |
| NAV-003 | CTA na dopyt musí byť dostupné z každej hlavnej stránky. | Povinné | Každá stránka má viditeľný odkaz na formulár alebo kontakt. |
| NAV-004 | Pätička musí obsahovať základné odkazy a kontaktné informácie. | Povinné | Pätička obsahuje navigáciu, kontakt a právne odkazy. |

### 18.2 Obsahové stránky

| ID | Požiadavka | Priorita | Akceptačné kritérium |
|---|---|---|---|
| CNT-001 | Administrátor musí vedieť upraviť texty hlavných stránok. | Odporúčané | Texty nie sú pevne viazané na kód, ak bude použitý CMS. |
| CNT-002 | Každá stránka musí mať SEO titulok a meta popis. | Povinné | V zdrojovom kóde sú dostupné meta údaje. |
| CNT-003 | Každá stránka musí mať presne jeden hlavný nadpis H1. | Povinné | Stránka spĺňa základnú štruktúru nadpisov. |
| CNT-004 | Web musí zobrazovať obsah v slovenčine. | Povinné | Používateľské texty sú v slovenčine. |

### 18.3 Galéria

| ID | Požiadavka | Priorita | Akceptačné kritérium |
|---|---|---|---|
| IMG-001 | Web musí podporovať hlavný obrázok pre každú stránku. | Povinné | Každá hlavná stránka môže mať hero image. |
| IMG-002 | Web musí podporovať galériu s viacerými obrázkami. | Povinné | Fotky sa zobrazujú v mriežke. |
| IMG-003 | Obrázky musia mať alt texty. | Povinné | Každý obrázok má vyplnený alt text. |
| IMG-004 | Obrázky musia byť optimalizované. | Povinné | Veľké obrázky sa nenačítavajú zbytočne v plnom rozlíšení. |

### 18.4 Dopytový formulár

| ID | Požiadavka | Priorita | Akceptačné kritérium |
|---|---|---|---|
| INQ-001 | Používateľ môže odoslať dopyt na termín. | Povinné | Formulár sa dá úspešne odoslať po vyplnení povinných polí. |
| INQ-002 | Formulár validuje e-mail. | Povinné | Neplatný e-mail sa nedá odoslať. |
| INQ-003 | Formulár validuje dátumy. | Povinné | Odchod pred príchodom vyvolá chybu. |
| INQ-004 | Formulár zaznamená počet hostí. | Povinné | Dopyt obsahuje počet dospelých a detí. |
| INQ-005 | Formulár zaznamená informáciu o zvierati. | Povinné | Dopyt obsahuje hodnotu áno alebo nie. |
| INQ-006 | Formulár obsahuje GDPR súhlas. | Povinné | Bez súhlasu sa formulár nedá odoslať. |
| INQ-007 | Po odoslaní sa zobrazí potvrdenie. | Povinné | Používateľ vidí správu o prijatí dopytu. |
| INQ-008 | Dopyt je odoslaný majiteľovi e-mailom. | Povinné | Majiteľ dostane čitateľný e-mail s údajmi. |

### 18.5 Blog

| ID | Požiadavka | Priorita | Akceptačné kritérium |
|---|---|---|---|
| BLOG-001 | Web musí podporovať zoznam článkov. | Povinné | Blogová stránka zobrazuje publikované články. |
| BLOG-002 | Každý článok musí mať detail. | Povinné | Kliknutím na článok sa otvorí samostatná stránka. |
| BLOG-003 | Články musia mať kategóriu. | Odporúčané | Používateľ vie rozlíšiť typ článku. |
| BLOG-004 | Článok musí mať hlavný obrázok. | Odporúčané | Detail článku zobrazuje obrázok. |
| BLOG-005 | Článok musí obsahovať CTA na dopyt. | Povinné | V článku je blok smerujúci na kontakt alebo dopyt. |

### 18.6 Okolie

| ID | Požiadavka | Priorita | Akceptačné kritérium |
|---|---|---|---|
| AREA-001 | Web musí mať stránku Okolie. | Povinné | Stránka je dostupná z menu. |
| AREA-002 | Stránka musí zobrazovať základné služby v okolí. | Povinné | Potraviny, reštaurácia, autobus a vlak sú uvedené s dostupnou vzdialenosťou. |
| AREA-003 | Web musí podporovať karty miest v okolí. | Odporúčané | Miesta sa dajú pridávať ako štruktúrovaný obsah. |
| AREA-004 | Miesta v okolí musia mať kategórie. | Odporúčané | Používateľ vie rozlíšiť turistiku, jedlo, deti a podobne. |
| AREA-005 | Stránka musí podporovať mapový odkaz. | Povinné | Používateľ sa vie dostať na navigáciu podľa GPS. |

---

## 19. Nefunkčné požiadavky

### 19.1 Výkon

- Stránka musí byť optimalizovaná pre mobilné zariadenia.
- Hlavná stránka sa má načítať rýchlo aj pri pomalšom mobilnom pripojení.
- Obrázky musia používať lazy loading tam, kde to dáva zmysel.
- Hero obrázok musí byť optimalizovaný samostatne, aby nespomaľoval prvé vykreslenie.
- CSS a JavaScript nesmú byť zbytočne veľké.

### 19.2 Responzivita

Web musí podporovať:

- mobilné telefóny,
- tablety,
- notebooky,
- desktop.

Kľúčové šírky na testovanie:

- 360 px,
- 390 px,
- 768 px,
- 1024 px,
- 1440 px.

### 19.3 Prístupnosť

- Text musí mať dostatočný kontrast.
- Obrázky musia mať alt texty.
- Formulár musí mať správne labely.
- Navigácia musí byť použiteľná klávesnicou.
- Chybové hlášky vo formulári musia byť zrozumiteľné.
- Tlačidlá musia mať jasný text.

### 19.4 Bezpečnosť

- Formulár musí mať ochranu proti spamu.
- Serverová validácia musí kontrolovať povinné polia.
- Osobné údaje sa nesmú ukladať bez jasného účelu.
- Ak sa dopyty ukladajú do databázy, musí byť definovaná retenčná doba.
- Administrácia musí byť chránená prihlásením.

### 19.5 Právne požiadavky

Web musí obsahovať:

- zásady ochrany osobných údajov,
- informáciu o spracovaní údajov z dopytového formulára,
- cookie lištu, ak sa používajú analytické alebo marketingové cookies,
- obchodné alebo ubytovacie podmienky, ak budú pridané rezervácie,
- storno podmienky pri budúcej rezervácii.

---

## 20. SEO požiadavky

### 20.1 Základné SEO

Každá stránka musí mať:

- SEO titulok,
- meta popis,
- H1,
- logickú štruktúru H2 a H3,
- interné odkazy,
- čitateľnú URL,
- optimalizované obrázky,
- alt texty,
- Open Graph metadata pre zdieľanie.

### 20.2 Odporúčané kľúčové frázy

- Chata Skalnička
- chata Nižná
- chata Orava
- ubytovanie Nižná
- ubytovanie Orava
- chata pri Roháčoch
- chata pre rodiny s deťmi Orava
- chata so psom Orava
- chata s krbom Orava
- víkendový pobyt Orava
- ubytovanie Studená dolina

### 20.3 Návrh SEO titulkov

| Stránka | SEO titulok |
|---|---|
| Domov | Chata Skalnička, ubytovanie v Studenej doline na Orave |
| Chata | Chata Skalnička, vybavenie, izby a kapacita |
| Galéria | Galéria Chaty Skalnička, interiér, exteriér a okolie |
| Cenník | Cenník ubytovania, Chata Skalnička v Nižnej |
| Okolie | Okolie Chaty Skalnička, tipy na výlety na Orave |
| Blog | Blog Chaty Skalnička, tipy na pobyt a výlety na Orave |
| Kontakt | Kontakt a dopyt na pobyt, Chata Skalnička |

### 20.4 Návrh meta popisov

| Stránka | Meta popis |
|---|---|
| Domov | Útulná drevená Chata Skalnička v Studenej doline pri Nižnej. Kapacita až 9 osôb, krb, WiFi, veľký pozemok, gril a parkovanie pri objekte. |
| Chata | Pozrite si vybavenie Chaty Skalnička, izby, kúpeľne, kuchyňu, exteriér, detské vybavenie a pravidlá pobytu so psom. |
| Galéria | Fotografie Chaty Skalnička, exteriér, interiér, izby, terasa, altánok a prírodné prostredie Oravy. |
| Cenník | Aktuálne ceny pobytu v Chate Skalnička, sezónne obdobia, minimálny počet nocí a doplatok za domáce zviera. |
| Okolie | Tipy na výlety, služby a aktivity v okolí Chaty Skalnička, Nižnej, Oravy, Roháčov a Oravskej Magury. |
| Blog | Inšpirácie na víkend, rodinný pobyt, pobyt so psom, letné a zimné výlety v okolí Chaty Skalnička. |
| Kontakt | Pošlite dopyt na pobyt v Chate Skalnička. Vyberte termín, počet hostí a získajte potvrdenie dostupnosti. |

---

## 21. Analytika a meranie úspechu

### 21.1 Hlavné KPI

| KPI | Popis |
|---|---|
| Počet odoslaných dopytov | hlavná konverzia MVP |
| Konverzný pomer návšteva na dopyt | efektivita webu |
| Kliknutia na CTA | záujem používateľov |
| Zobrazenia cenníka | nákupný zámer |
| Zobrazenia kontaktu | nákupný zámer |
| Zobrazenia galérie | záujem o objekt |
| Čítanosť blogu | obsahová výkonnosť |
| Organická návštevnosť | SEO prínos |
| Najčastejšie prezerané články | plánovanie ďalšieho obsahu |
| Miera odchodov z formulára | kvalita formulára |

### 21.2 Odporúčané analytické udalosti

| Event | Spúšťač |
|---|---|
| `cta_inquiry_click` | kliknutie na tlačidlo dopytu |
| `inquiry_form_start` | používateľ začne vypĺňať formulár |
| `inquiry_form_submit` | úspešné odoslanie formulára |
| `gallery_image_open` | otvorenie fotografie v galérii |
| `price_section_view` | zobrazenie cenníka |
| `contact_page_view` | zobrazenie kontaktu |
| `blog_article_view` | zobrazenie článku |
| `map_click` | kliknutie na mapu alebo navigáciu |
| `phone_click` | kliknutie na telefón, ak bude uvedený |
| `email_click` | kliknutie na e-mail, ak bude uvedený |

---

## 22. CMS a administrácia obsahu

### 22.1 Minimálne editovateľné oblasti

Administrátor alebo správca obsahu musí vedieť upraviť:

- hlavný text na domovskej stránke,
- fotografie,
- údaje o kapacite,
- vybavenie,
- cenník,
- pravidlá pobytu,
- informácie o zvieratách,
- vzdialenosti k službám,
- blogové články,
- miesta v okolí,
- FAQ,
- kontaktné údaje,
- SEO titulky a popisy.

### 22.2 Roly

| Rola | Oprávnenia |
|---|---|
| Administrátor | plná správa webu, obsahu, cien, formulárov a nastavení |
| Editor | správa textov, blogu, galérie a okolia |
| Majiteľ | čítanie dopytov, úprava cien a základných informácií |

Pre MVP môže byť rola Administrátor a Editor zlúčená, ak bude web spravovať jedna osoba.

---

## 23. Dátový model

### 23.1 Entita Accommodation

| Pole | Typ | Popis |
|---|---|---|
| id | string | identifikátor objektu |
| name | string | Chata Skalnička |
| slug | string | URL identifikátor |
| headline | string | hlavný claim |
| shortDescription | text | krátky opis |
| longDescription | rich text | dlhý opis |
| locationName | string | Nižná, okres Tvrdošín |
| address | string | Nižniansky Mlyn, 027 43 Nižná |
| gpsLat | decimal | zemepisná šírka |
| gpsLng | decimal | zemepisná dĺžka |
| maxGuests | integer | maximálna kapacita |
| fixedBeds | integer | pevné lôžka |
| extraBeds | integer | prístelky |
| bedroomsCount | integer | počet spální |
| bathroomsCount | integer | počet kúpeľní |
| toiletsCount | integer | počet toaliet |
| parkingPlaces | integer | počet parkovacích miest |
| landSizeM2 | integer | veľkosť pozemku |
| petsAllowed | boolean | povolené zvieratá |
| petPolicy | text | pravidlá pre zvieratá |
| ratingValue | decimal | hodnotenie |
| ratingCount | integer | počet hodnotení |

### 23.2 Entita Room

| Pole | Typ | Popis |
|---|---|---|
| id | string | identifikátor izby |
| accommodationId | string | väzba na objekt |
| name | string | názov izby |
| floor | string | podlažie |
| fixedBeds | integer | počet pevných lôžok |
| extraBeds | integer | počet prísteliek |
| bedDescription | text | typy postelí |
| hasBalcony | boolean | balkón |
| hasWifi | boolean | WiFi |
| description | text | doplňujúci opis |

### 23.3 Entita Amenity

| Pole | Typ | Popis |
|---|---|---|
| id | string | identifikátor vybavenia |
| name | string | názov vybavenia |
| category | string | interiér, kuchyňa, kúpeľňa, exteriér, deti, služby |
| icon | string | voliteľná ikona |
| description | text | doplňujúci opis |
| isHighlighted | boolean | či sa zobrazuje medzi hlavnými benefitmi |

### 23.4 Entita PriceSeason

| Pole | Typ | Popis |
|---|---|---|
| id | string | identifikátor ceny |
| name | string | názov obdobia |
| dateFrom | date | začiatok obdobia |
| dateTo | date | koniec obdobia |
| weekdayRule | string | pracovné dni, víkend, všetky dni |
| pricePerObjectNight | decimal | cena za objekt a noc |
| minimumNights | integer | minimálny počet nocí |
| includedText | text | čo je v cene |
| note | text | poznámka |

### 23.5 Entita GalleryImage

| Pole | Typ | Popis |
|---|---|---|
| id | string | identifikátor obrázka |
| accommodationId | string | väzba na objekt |
| url | string | URL obrázka |
| title | string | názov obrázka |
| altText | string | alt text |
| category | string | kategória galérie |
| isHero | boolean | hlavný obrázok |
| sortOrder | integer | poradie |

### 23.6 Entita NearbyPlace

| Pole | Typ | Popis |
|---|---|---|
| id | string | identifikátor miesta |
| name | string | názov miesta |
| category | string | kategória |
| description | text | opis |
| distanceText | string | vzdialenosť |
| travelTimeText | string | čas dopravy |
| suitableFor | array | deti, pes, dážď, zima, leto |
| gpsLat | decimal | zemepisná šírka |
| gpsLng | decimal | zemepisná dĺžka |
| mapUrl | string | odkaz na mapu |
| imageUrl | string | obrázok |
| season | string | sezóna |
| difficulty | string | náročnosť |

### 23.7 Entita BlogPost

| Pole | Typ | Popis |
|---|---|---|
| id | string | identifikátor článku |
| title | string | titulok |
| slug | string | URL identifikátor |
| excerpt | text | krátky úvod |
| content | rich text | obsah článku |
| category | string | kategória |
| heroImage | string | hlavný obrázok |
| altText | string | alt text |
| seoTitle | string | SEO titulok |
| seoDescription | string | meta popis |
| publishedAt | datetime | dátum publikácie |
| updatedAt | datetime | dátum úpravy |
| status | string | draft, published, hidden |

### 23.8 Entita Inquiry

| Pole | Typ | Popis |
|---|---|---|
| id | string | identifikátor dopytu |
| name | string | meno používateľa |
| email | string | e-mail |
| phone | string | telefón |
| arrivalDate | date | dátum príchodu |
| departureDate | date | dátum odchodu |
| adults | integer | počet dospelých |
| children | integer | počet detí |
| hasPet | boolean | domáce zviera |
| message | text | správa |
| gdprConsent | boolean | súhlas |
| createdAt | datetime | dátum odoslania |
| status | string | nový, spracovaný, uzavretý |

### 23.9 Budúce entity pre rezervácie

- Reservation
- AvailabilityBlock
- Payment
- Guest
- CancellationPolicy
- EmailTemplate
- BookingSource
- CalendarSync

---

## 24. Budúci rezervačný modul

### 24.1 Cieľ

Budúci rezervačný modul má používateľovi umožniť zistiť dostupnosť a cenu pre konkrétny termín. Nemusí hneď fungovať ako plne automatický e-shop. Môže začať ako potvrdená rezervácia po schválení majiteľom.

### 24.2 Fázy implementácie

#### Fáza 1: dostupnostný kalendár

- majiteľ vie označiť obsadené termíny,
- používateľ vidí dostupné a obsadené dni,
- používateľ stále odosiela len dopyt.

#### Fáza 2: výpočet ceny

- používateľ vyberie príchod a odchod,
- systém vypočíta počet nocí,
- systém aplikuje sezónnu cenu,
- systém skontroluje minimálny počet nocí,
- systém zobrazí orientačnú cenu.

#### Fáza 3: rezervácia na potvrdenie

- používateľ vytvorí rezerváciu,
- rezervácia má stav čaká na potvrdenie,
- majiteľ ju potvrdí alebo odmietne,
- používateľ dostane e-mail.

#### Fáza 4: platby

- zálohová platba,
- doplatok,
- storno pravidlá,
- fakturačné údaje, ak budú potrebné.

#### Fáza 5: synchronizácia

- export iCal,
- import externých kalendárov,
- prípadné napojenie na ubytovacie platformy.

### 24.3 Rezervačné stavy

| Stav | Popis |
|---|---|
| Draft | používateľ ešte nedokončil rezerváciu |
| Inquiry | dopyt bez potvrdenia |
| Pending confirmation | čaká na potvrdenie majiteľom |
| Confirmed | rezervácia potvrdená |
| Cancelled | rezervácia zrušená |
| Rejected | rezervácia odmietnutá |
| Completed | pobyt prebehol |

---

## 25. Obsahové odporúčania pre MVP

### 25.1 Domovská stránka, návrh hlavného textu

> Chata Skalnička je útulná drevená chata v Studenej doline pri obci Nižná na Orave. Ponúka priestor pre rodiny, menšie skupiny aj páry, ktoré hľadajú pokoj v prírode, pohodlie, krb, veľký pozemok a výlety v okolí. V lete si užijete terasu, gril a hry na záhrade, v zime Vás privíta teplo krbu a zasnežená krajina.

### 25.2 Krátky benefitový blok

- kapacita až 9 osôb vrátane prísteliek,
- 3 spálne a 2 kúpeľne,
- WiFi v celom objekte,
- krb, radiátory a podlahové kúrenie,
- veľký čiastočne oplotený pozemok 1500 m²,
- altánok, gril, kotlík a vonkajší krb,
- detské ihrisko, hojdačka, šmýkačka a preliezky,
- parkovanie až pre 10 áut,
- malé domáce zviera za poplatok.

### 25.3 CTA texty

- Opýtať sa na termín
- Poslať dopyt
- Zistiť dostupnosť
- Pozrieť cenník
- Pozrieť galériu
- Naplánovať pobyt na Orave

### 25.4 Krátky text pre stránku Cenník

> Ceny sú uvedené za celý objekt a noc. Presná dostupnosť a výsledná cena závisia od termínu, počtu nocí a prípadných doplnkov. Pošlite nám dopyt s termínom a ozveme sa Vám s potvrdením.

### 25.5 Text pre domácich miláčikov

> Pobyt s malým domácim zvieraťom je možný za poplatok 15 € / pobyt. Prosíme, uveďte zviera už pri odoslaní dopytu, aby sme Vám mohli potvrdiť podmienky pobytu.

---

## 26. Dizajnové odporúčania

### 26.1 Vizuálny smer

Dizajn má podporovať atmosféru drevenej chaty v prírode. Vhodný smer:

- teplé prírodné farby,
- drevo,
- zelené a zemité tóny,
- veľké fotografie,
- čistá typografia,
- dostatok vzduchu,
- pokojný vizuálny rytmus,
- žiadne agresívne predajné prvky.

### 26.2 Komponenty

- hero blok,
- rýchle fakty s ikonami,
- benefit cards,
- fotogaléria,
- cenová tabuľka,
- karta izby,
- karta vybavenia,
- karta miesta v okolí,
- blog card,
- CTA blok,
- formulár,
- FAQ accordion,
- mapa.

### 26.3 UX zásady

- používateľ musí mať vždy jasný ďalší krok,
- najdôležitejšie informácie nesmú byť skryté v dlhom texte,
- cena musí byť ľahko dostupná,
- dopyt musí byť jednoduchý,
- mobilná verzia musí byť rovnako kvalitná ako desktop,
- galéria musí byť rýchla a prehľadná.

---

## 27. Technické odporúčania

### 27.1 Frontend

Vhodné možnosti:

- statický alebo hybridný web,
- server-side rendering alebo static generation,
- responzívny dizajn,
- optimalizácia obrázkov,
- komponentová architektúra.

### 27.2 Backend pre MVP

MVP môže fungovať s jednoduchým backendom pre:

- odosielanie dopytového formulára,
- ukladanie dopytov, ak je požadované,
- správu obsahu, ak bude použitý CMS,
- ochranu formulára proti spamu.

### 27.3 Možné CMS prístupy

- headless CMS,
- jednoduchý admin panel,
- markdown súbory pre blog a obsah,
- databázové riešenie pripravené na rezervácie.

Pre budúci rezervačný systém je vhodné neukladať ceny, dostupnosť a dopyty len ako statické texty.

---

## 28. E-mailové šablóny

### 28.1 E-mail majiteľovi po dopyte

Predmet:

> Nový dopyt na pobyt v Chate Skalnička

Obsah:

> Prišiel nový dopyt na pobyt.
>
> Meno: {{name}}  
> E-mail: {{email}}  
> Telefón: {{phone}}  
> Termín: {{arrivalDate}} až {{departureDate}}  
> Dospelí: {{adults}}  
> Deti: {{children}}  
> Domáce zviera: {{hasPet}}  
> Správa: {{message}}

### 28.2 Potvrdenie používateľovi

Predmet:

> Prijali sme Váš dopyt, Chata Skalnička

Obsah:

> Dobrý deň,
>
> ďakujeme za Váš dopyt na pobyt v Chate Skalnička. Vašu správu sme prijali a ozveme sa Vám s potvrdením dostupnosti a ceny pre vybraný termín.
>
> Termín: {{arrivalDate}} až {{departureDate}}  
> Počet hostí: {{adults}} dospelí, {{children}} deti
>
> Chata Skalnička

---

## 29. Testovacie scenáre

### 29.1 Obsah a navigácia

- Používateľ otvorí domovskú stránku a vidí hlavný claim, lokalitu a CTA.
- Používateľ otvorí menu na mobile a dostane sa na každú hlavnú stránku.
- Používateľ prejde z blogu na detail chaty.
- Používateľ prejde z cenníka na dopytový formulár.

### 29.2 Galéria

- Používateľ otvorí galériu na mobile.
- Používateľ otvorí fotografiu vo väčšom náhľade.
- Používateľ zavrie náhľad fotografie.
- Obrázky majú alt texty.

### 29.3 Cenník

- Používateľ vidí všetky cenové obdobia.
- Používateľ vidí minimálny počet nocí.
- Používateľ vidí informáciu, čo je zahrnuté v cene.
- Používateľ vidí doplatok za domáce zviera.

### 29.4 Dopytový formulár

- Používateľ odošle platný formulár.
- Používateľ zadá neplatný e-mail a vidí chybu.
- Používateľ zadá odchod pred príchodom a vidí chybu.
- Používateľ neoznačí GDPR súhlas a formulár sa neodošle.
- Majiteľ dostane e-mail s dopytom.
- Používateľ vidí potvrdenie po odoslaní.

### 29.5 Responzivita

- Web je použiteľný na šírke 360 px.
- Web je použiteľný na šírke 768 px.
- Web je použiteľný na šírke 1440 px.
- CTA tlačidlá sú viditeľné a klikateľné na mobile.

---

## 30. Riziká a otvorené otázky

### 30.1 Riziká

| Riziko | Dopad | Návrh riešenia |
|---|---|---|
| Nedostatok vlastných fotografií | slabšia dôvera a nižšia konverzia | pripraviť fotenie interiéru, exteriéru a sezónnych scén |
| Neaktuálne ceny | nespokojnosť hostí | spravovať ceny cez CMS alebo jednoduchú dátovú tabuľku |
| Nejasné pravidlá pre zvieratá | konflikty pri pobyte | uviesť pravidlá priamo pri formulári a v FAQ |
| Chýbajúce konkrétne tipy v okolí | slabší blog a SEO | pripraviť zoznam validovaných miest v okolí |
| Rezervačný modul pridaný bez prípravy | prerábka dátového modelu | už v MVP oddeliť dopyt, ceny, dostupnosť a budúce rezervácie |
| Príliš veľa textu na domovskej stránke | nízka čitateľnosť | použiť krátke sekcie, karty, ikony a CTA |

### 30.2 Otvorené otázky

- Aké sú presné kontaktné údaje majiteľa?
- Má chata vlastné logo alebo vizuálnu identitu?
- Môžu sa používať fotografie zo zdrojového portálu aj na samostatnom webe?
- Má byť web iba v slovenčine alebo neskôr aj v češtine, poľštine, angličtine?
- Budú sa dopyty iba posielať e-mailom alebo aj ukladať do administrácie?
- Bude blog spravovať majiteľ alebo externý správca?
- Aké konkrétne miesta v okolí sa majú zaradiť do prvej verzie?
- Majú byť ceny vždy verejné alebo len orientačné?
- Má byť povolený pobyt len s jedným malým zvieraťom alebo viacerými?
- Bude sa vyžadovať záloha pri budúcej rezervácii?

---

## 31. Prioritizovaný backlog

### 31.1 Must have

| Položka | Popis |
|---|---|
| Domovská stránka | prezentácia chaty, benefity, CTA |
| Stránka Chata | detail objektu, izieb, vybavenia a pravidiel |
| Galéria | fotografie chaty a okolia |
| Cenník | ceny, minimálne pobyty, doplatky |
| Kontakt | dopytový formulár a základný kontakt |
| Responzívny dizajn | mobil, tablet, desktop |
| SEO základy | titulky, meta popisy, štruktúra nadpisov |
| GDPR súhlas | povinný súhlas vo formulári |
| E-mail majiteľovi | odoslanie dopytu |

### 31.2 Should have

| Položka | Popis |
|---|---|
| Blog | články a kategórie |
| Okolie | základný lokálny sprievodca |
| FAQ | najčastejšie otázky |
| Analytika | meranie dopytov a CTA |
| Open Graph | lepšie zdieľanie na sociálnych sieťach |
| Potvrdzovací e-mail používateľovi | dôvera po odoslaní formulára |

### 31.3 Could have

| Položka | Popis |
|---|---|
| Filtrovanie galérie | kategórie fotiek |
| Interaktívna mapa okolia | miesta a navigácia |
| Admin dopytov | evidencia dopytov v systéme |
| Dostupnostný kalendár bez rezervácie | vizuálna informácia o obsadenosti |
| Sezónne landing pages | leto, zima, rodiny, pes |

### 31.4 Future

| Položka | Popis |
|---|---|
| Online rezervácia | výber termínu a vytvorenie rezervácie |
| Výpočet ceny | podľa sezóny a počtu nocí |
| Platba zálohy | online platobná brána |
| Správa rezervácií | administrácia rezervácií |
| Synchronizácia kalendárov | iCal, externé platformy |
| Viacjazyčnosť | česká, anglická alebo poľská verzia |

---

## 32. Definícia hotového MVP

MVP je hotové, keď:

- web je dostupný verejne,
- všetok používateľský obsah je v slovenčine,
- domovská stránka jasne prezentuje Chatu Skalnička,
- používateľ vie nájsť kapacitu, vybavenie, cenu, polohu a pravidlá,
- galéria funguje na mobile aj desktope,
- cenník je zrozumiteľný,
- dopytový formulár funguje a posiela e-mail majiteľovi,
- stránka obsahuje základné informácie o okolí,
- blog je pripravený minimálne technicky, aj keby obsahoval len prvé články,
- web má základné SEO nastavenia,
- web má právne minimum pre formulár a cookies,
- web je pripravený na budúce rozšírenie o dostupnosť a rezervácie.

---

## 33. Odporúčaný plán dodania

### Fáza 0: príprava obsahu

- potvrdenie textov,
- výber fotografií,
- doplnenie kontaktných údajov,
- potvrdenie cien,
- potvrdenie pravidiel pobytu,
- doplnenie miest v okolí.

### Fáza 1: MVP dizajn a štruktúra

- návrh informačnej architektúry,
- wireframe domovskej stránky,
- wireframe detailu chaty,
- wireframe cenníka,
- wireframe kontaktu,
- návrh vizuálneho štýlu.

### Fáza 2: implementácia MVP

- implementácia stránok,
- implementácia galérie,
- implementácia formulára,
- SEO metadata,
- responzivita,
- analytika,
- právne stránky.

### Fáza 3: obsah a optimalizácia

- publikovanie blogových článkov,
- doplnenie okolia,
- kontrola textov,
- optimalizácia obrázkov,
- testovanie na zariadeniach.

### Fáza 4: rozvoj

- FAQ,
- rozšírená mapa okolia,
- dostupnostný kalendár,
- budúci rezervačný modul.

---

## 34. Záver

Produkt má byť navrhnutý ako prezentačný web s obsahovou stratégiou a jasnou cestou k dopytu. Najväčšou hodnotou nie je len zoznam vybavenia, ale kombinácia atmosféry chaty, dôveryhodných praktických informácií, transparentného cenníka, fotiek, tipov na pobyt a jednoduchého kontaktu.

Najvhodnejší prístup pre prvú verziu je:

**Chata Skalnička ako samostatný slovenský web, ktorý spája prezentáciu ubytovania, lokálneho sprievodcu, blog a dopytový formulár, pričom technicky počíta s budúcou online rezerváciou.**
