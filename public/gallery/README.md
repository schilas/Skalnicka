# Fotogaléria Chaty Skalnička

Tento adresár (`public/gallery/`) slúži na lokálne ukladanie fotografií pre webovú stránku Chaty Skalnička.

## Štruktúra priečinkov podľa kategórií:
Pre lepšiu prehľadnosť sme vytvorili podadresáre zodpovedajúce kategóriám v galérii:

- `exterior/` – Exteriér, záhrada, terasa, altánok, parkovanie, zimné/letné pohľady na chatu
- `interior/` – Spoločenská obývačka, krb, schodisko
- `bedroom/` – Spálne v podkroví a na poschodí (dvojlôžková, trojlôžková, rodinná)
- `kitchen/` – Kuchyňa, jedáleň, vybavenie kuchyne
- `bathroom/` – Kúpeľne a toalety
- `surroundings/` – Okolitá príroda, Studená dolina, Roháče, aktivity v okolí

## Odporúčania pre fotografie:
1. **Formát:** Najlepšie `.webp` (prípadne `.jpg` / `.jpeg`).
2. **Názvy súborov:** Používajte malé písmená, pomlčky namiesto medzier a bez diakritiky (napr. `exterier-zima-01.webp`, `spalna-balkon.webp`).
3. **Prepojenie s kódom:** Po nahratí obrázka sem pridajte príslušnú položku do súboru `src/data/chataData.ts` (v poli `galleryImagesData`) s relatívnou cestou:
   ```ts
   {
     id: 11,
     url: '/gallery/exterior/exterier-zima-01.webp',
     title: 'Chata Skalnička v zime',
     altText: 'Zasnežený exteriér Chaty Skalnička v Studenej doline',
     type: 'image',
     category: 'exterior',
     categoryLabel: 'Exteriér a zima',
     isHero: false,
     sortOrder: 11,
     span: 'md:col-span-1 md:row-span-1',
   }
   ```
