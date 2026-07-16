import { Accommodation, Room, Amenity, PriceSeason, GalleryImage, FAQItem } from '@/types/chata';

export const accommodationData: Accommodation = {
  id: 'skalnicka-nizna-001',
  name: 'Chata Skalnička',
  slug: 'chata-skalnicka',
  headline: 'Oddych, krb a priestor pre spoločné chvíle v srdci oravskej prírody.',
  tagline: 'Oddych, krb a priestor pre spoločné chvíle v srdci oravskej prírody.',
  shortDescription: 'Útulná drevená chata v Studenej doline pri obci Nižná na Orave. Ponúka priestor pre rodiny, menšie skupiny aj páry, ktoré hľadajú pokoj v prírode, krb, veľký pozemok a výlety v okolí.',
  longDescription: [
    'Chata Skalnička je útulná drevená chata situovaná v tichom prírodnom prostredí Studenej doliny pri obci Nižná na Orave. Predstavuje ideálne miesto pre rodinné dovolenky, stretnutia priateľov či romantické pobyty v prostredí, kde sa stretáva ticho lesa s vôňou dreva a domácim pohodlím.',
    'V lete si vychutnáte veľkú slnečnú záhradu, rannú kávu na terase, večerné grilovanie či varenie tradičného gulášu v altánku s vonkajším krbom. Pre deti je pripravené bezpečné ihrisko s hojdačkou, šmýkačkou a preliezkami na čiastočne oplotenom pozemku s rozlohou 1 500 m².',
    'V zime Vás po návrate z neďalekých zjazdoviek v Roháčoch privíta príjemné teplo podlahového kúrenia a praskajúce drevo v krbe. Priestranná spoločenská obývačka prepojená s jedálňou a plne vybavenou kuchyňou poskytuje dostatok miesta na spoločné večery.'
  ],
  locationName: 'Nižná, okres Tvrdošín, Orava',
  address: 'Nižniansky Mlyn, 027 43 Nižná',
  gpsLat: 49.3115,
  gpsLng: 19.5244,
  phone: '+421 900 000 000',
  email: 'info@chata-skalnicka.sk',
  coordinates: { lat: 49.3115, lng: 19.5244 },
  maxGuests: 9,
  fixedBeds: 7,
  extraBeds: 2,
  bedroomsCount: 3,
  bathroomsCount: 2,
  toiletsCount: 2,
  parkingPlaces: 10,
  landSizeM2: 1500,
  petsAllowed: true,
  petPolicy: 'Pobyt s malým domácim zvieraťom je možný za poplatok 15 € / pobyt. Prosíme, uveďte zviera už pri odoslaní dopytu, aby sme Vám mohli potvrdiť podmienky pobytu.',
  ratingValue: 9.8,
  ratingCount: 13,
};

export const roomsData: Room[] = [
  {
    id: 'room-1',
    accommodationId: 'skalnicka-nizna-001',
    name: 'Spálňa 1 (Dvojlôžková)',
    floor: 'Podkrovie',
    fixedBeds: 2,
    extraBeds: 0,
    bedDescription: '1× manželská posteľ (180×200 cm)',
    hasBalcony: true,
    hasWifi: true,
    description: 'Útulná svetlá spálňa s manželskou posteľou z masívneho dreva, kvalitnými matracmi a priamym výhľadom na okolitú zeleň a lesy Studenej doliny.',
    beds: [
      { type: 'manželská posteľ', count: 1 }
    ],
    capacity: 2,
    features: ['Vlastný balkón s výhľadom', 'Vysokorýchlostné WiFi', 'Masívny drevený nábytok', 'Úložné priestory a komoda']
  },
  {
    id: 'room-2',
    accommodationId: 'skalnicka-nizna-001',
    name: 'Spálňa 2 (Trojlôžková s prístelkou)',
    floor: 'Podkrovie',
    fixedBeds: 2,
    extraBeds: 1,
    bedDescription: '1× manželská posteľ + 1× prístelka / rozkladacie lôžko',
    hasBalcony: false,
    hasWifi: true,
    description: 'Priestranná spálňa ideálna pre menšiu rodinu. Ponúka pohodlné dvojlôžko a plnohodnotnú prístelku s úložnými priestormi na oblečenie.',
    beds: [
      { type: 'manželská posteľ', count: 1 },
      { type: 'prístelka / rozkladacie lôžko', count: 1 }
    ],
    capacity: 3,
    features: ['Vysokorýchlostné WiFi', 'Priestranná šatníková skriňa', 'Možnosť plnohodnotnej prístelky', 'Tiché umiestnenie do záhrady']
  },
  {
    id: 'room-3',
    accommodationId: 'skalnicka-nizna-001',
    name: 'Spálňa 3 (Trojlôžková s detskou postieľkou a prístelkou)',
    floor: 'Podkrovie',
    fixedBeds: 3,
    extraBeds: 1,
    bedDescription: '1× manželská posteľ + 1× samostatné lôžko + 1× detská postieľka + 1× prístelka',
    hasBalcony: true,
    hasWifi: true,
    description: 'Najväčšia rodinná spálňa s balkónom. Okrem troch pevných lôžok a prístelky je pripravená aj drevená detská postieľka pre najmenších hostí.',
    beds: [
      { type: 'manželská posteľ', count: 1 },
      { type: 'samostatné lôžko', count: 1 },
      { type: 'prístelka', count: 1 }
    ],
    capacity: 4,
    features: ['Vlastný balkón', 'Detská postieľka na vyžiadanie', 'Priestranné rozloženie pre rodiny', 'Vysokorýchlostné WiFi']
  },
];

export const amenitiesData: Amenity[] = [
  // Interiér & Spoločenská miestnosť
  { id: 'am-1', name: 'Krb v obývačke', category: 'fireplace', categoryLabel: 'Interiér a teplo', icon: 'flame', description: 'Vnútorný krb s pripraveným palivovým drevom pre romantickú atmosféru a teplo.', isHighlighted: true, isHighlight: true },
  { id: 'am-2', name: 'Vysokorýchlostné WiFi', category: 'general', categoryLabel: 'Pripojenie a služby', icon: 'wifi', description: 'Bezdrôtový internet dostupný vo všetkých izbách a na terase.', isHighlighted: true, isHighlight: true },
  { id: 'am-3', name: 'Podlahové kúrenie a radiátory', category: 'fireplace', categoryLabel: 'Interiér a teplo', icon: 'flame', description: 'Kombinované kúrenie zaisťujúce celoročný komfort bez nutnosti neustáleho prikurovania.', isHighlighted: true, isHighlight: true },
  { id: 'am-4', name: 'Spoločenská obývačka s TV', category: 'fireplace', categoryLabel: 'Interiér a teplo', icon: 'tv', description: 'Priestranná pohovka, jedálenský stôl pre 9 osôb a televízor.', isHighlighted: false, isHighlight: false },

  // Kuchyňa
  { id: 'am-5', name: 'Kompletne vybavená kuchyňa', category: 'kitchen', categoryLabel: 'Kuchyňa a jedáleň', icon: 'utensils', description: 'Chladnička s mrazničkou, varná doska, elektrická rúra a rýchlovarná kanvica.', isHighlighted: true, isHighlight: true },
  { id: 'am-6', name: 'Mikrovlnná rúra a hriankovač', category: 'kitchen', categoryLabel: 'Kuchyňa a jedáleň', icon: 'coffee', description: 'Rýchly ohrev a príprava raňajok pre celú rodinu.', isHighlighted: false, isHighlight: false },
  { id: 'am-7', name: 'Kompletný riad a hrnce', category: 'kitchen', categoryLabel: 'Kuchyňa a jedáleň', icon: 'utensils', description: 'Taniere, poháre, príbor, hrnce, panvice a náčinie na grilovanie.', isHighlighted: false, isHighlight: false },

  // Kúpeľne
  { id: 'am-8', name: '2× samostatná kúpeľňa', category: 'general', categoryLabel: 'Kúpeľne a hygienické zázemie', icon: 'shield', description: 'Jedna kúpeľňa so sprchovým kútom a jedna s vaňou, ideálne pre rodiny.', isHighlighted: true, isHighlight: true },
  { id: 'am-9', name: '2× toaleta', category: 'general', categoryLabel: 'Kúpeľne a hygienické zázemie', icon: 'shield', description: 'Toalety na prízemí aj poschodí pre maximálne pohodlie.', isHighlighted: false, isHighlight: false },
  { id: 'am-10', name: 'Uteráky a posteľná bielizeň', category: 'general', categoryLabel: 'Kúpeľne a hygienické zázemie', icon: 'shield', description: 'Čistá posteľná bielizeň a uteráky pre každého prihláseného hosťa sú zahrnuté v cene.', isHighlighted: false, isHighlight: false },

  // Exteriér & Záhrada
  { id: 'am-11', name: 'Veľký pozemok 1 500 m²', category: 'garden', categoryLabel: 'Exteriér a záhrada', icon: 'trees', description: 'Čiastočne oplotená slnečná záhrada obklopená zeleňou.', isHighlighted: true, isHighlight: true },
  { id: 'am-12', name: 'Altánok s vonkajším krbom', category: 'garden', categoryLabel: 'Exteriér a záhrada', icon: 'trees', description: 'Zastrešené posedenie v altánku pre večerné grilovačky za každého počasia.', isHighlighted: true, isHighlight: true },
  { id: 'am-13', name: 'Gril, kotlík na guláš a ohnisko', category: 'garden', categoryLabel: 'Exteriér a záhrada', icon: 'utensils', description: 'Všetko potrebné pre tradičný oravský guláš a opekanie slaniny.', isHighlighted: true, isHighlight: true },
  { id: 'am-14', name: 'Slnečná vonkajšia terasa', category: 'garden', categoryLabel: 'Exteriér a záhrada', icon: 'trees', description: 'Drevená terasa s posedením s priamym výstupom z obývačky.', isHighlighted: false, isHighlight: false },
  { id: 'am-15', name: 'Parkovanie pre 10 áut pri objekte', category: 'parking', categoryLabel: 'Pripojenie a služby', icon: 'car', description: 'Súkromné bezplatné parkovisko priamo pred chatou dostatočné aj pre viacero rodín.', isHighlighted: true, isHighlight: true },

  // Deti
  { id: 'am-16', name: 'Detské ihrisko a šmýkačka', category: 'kids', categoryLabel: 'Vybavenie pre deti', icon: 'baby', description: 'Hojdačka, drevené preliezky, pieskovisko a šmýkačka na záhrade.', isHighlighted: true, isHighlight: true },
  { id: 'am-17', name: 'Detská postieľka a jedálenská stolička', category: 'kids', categoryLabel: 'Vybavenie pre deti', icon: 'baby', description: 'Bezplatne k dispozícii po dohode pri rezervácii.', isHighlighted: false, isHighlight: false },

  // Zvieratá
  { id: 'am-18', name: 'Malé domáce zviera povolené', category: 'general', categoryLabel: 'Pripojenie a služby', icon: 'dog', description: 'Pobyt vychovaného menšieho psíka alebo mačky za poplatok 15 € / pobyt.', isHighlighted: true, isHighlight: true },
];

export const priceSeasonsData: PriceSeason[] = [
  {
    id: 'weekend',
    name: 'Víkendový pobyt (Piatok až sobota)',
    dateFrom: '4. 1.',
    dateTo: '22. 12.',
    weekdayRule: 'Piatok – Nedeľa (víkendy)',
    pricePerObjectNight: 150,
    minimumNights: 2,
    includedText: [
      'Celý objekt pre max. 9 osôb',
      'Posteľná bielizeň a uteráky',
      'Palivové drevo do krbu',
      'Vysokorýchlostné WiFi a parkovanie (10 áut)',
      'Spotreba vody a energií v primeranom rozsahu'
    ],
    note: 'Ideálne pre predĺžené rodinné víkendy na Orave.',
    notes: 'Ideálne pre predĺžené rodinné víkendy na Orave.'
  },
  {
    id: 'workdays',
    name: 'Pobyt počas týždňa (Nedeľa až štvrtok)',
    dateFrom: '4. 1.',
    dateTo: '22. 12.',
    weekdayRule: 'Nedeľa – Štvrtok (pracovné dni)',
    pricePerObjectNight: 125,
    minimumNights: 3,
    includedText: [
      'Celý objekt pre max. 9 osôb',
      'Posteľná bielizeň a uteráky',
      'Palivové drevo do krbu',
      'Vysokorýchlostné WiFi a parkovanie (10 áut)',
      'Zvýhodnená cena pri pobyte na minimálne 3 noci'
    ],
    note: 'Výhodná voľba pre pokojnejšiu dovolenku bez víkendového ruchu.',
    notes: 'Výhodná voľba pre pokojnejšiu dovolenku bez víkendového ruchu.'
  },
  {
    id: 'summer',
    name: 'Letné prázdniny (Júl a august)',
    dateFrom: '1. 7.',
    dateTo: '31. 8.',
    weekdayRule: 'Letná sezóna',
    pricePerObjectNight: 160,
    minimumNights: 4,
    includedText: [
      'Celý objekt pre max. 9 osôb',
      'Posteľná bielizeň, uteráky a drevo na grilovanie v altánku',
      'Súkromná záhrada 1 500 m² s detským ihriskom',
      'Vysokorýchlostné WiFi a parkovanie pre 10 áut'
    ],
    note: 'Letné pobyty s využitím altánku, grilu a turistiky v Roháčoch.',
    notes: 'Letné pobyty s využitím altánku, grilu a turistiky v Roháčoch.'
  },
  {
    id: 'christmas',
    name: 'Vianočný pobyt (23. 12. až 26. 12.)',
    dateFrom: '23. 12.',
    dateTo: '26. 12.',
    weekdayRule: 'Vianočné sviatky',
    pricePerObjectNight: 180,
    minimumNights: 3,
    includedText: [
      'Sviatočná vianočná atmosféra pri krbe',
      'Celý objekt pre max. 9 osôb',
      'Posteľná bielizeň, uteráky a drevo do krbu',
      'Súkromné parkovanie a WiFi'
    ],
    note: 'Nezabudnuteľné Vianoce v zasneženej drevenej chate.',
    notes: 'Nezabudnuteľné Vianoce v zasneženej drevenej chate.'
  },
  {
    id: 'newyear',
    name: 'Silvester (27. 12. až 3. 1.)',
    dateFrom: '27. 12.',
    dateTo: '3. 1.',
    weekdayRule: 'Silvestrovský termín',
    pricePerObjectNight: 300,
    minimumNights: 3,
    includedText: [
      'Oslava príchodu nového roka v súkromí chaty',
      'Celý objekt pre max. 9 osôb',
      'Posteľná bielizeň, uteráky a neobmedzené drevo do krbu',
      'Parkovanie pre 10 áut a WiFi'
    ],
    note: 'Najžiadanejší zimný termín na Orave.',
    notes: 'Najžiadanejší zimný termín na Orave.'
  },
  {
    id: 'easter',
    name: 'Veľká noc (3. 4. až 6. 4.)',
    dateFrom: '3. 4.',
    dateTo: '6. 4.',
    weekdayRule: 'Veľkonočné sviatky',
    pricePerObjectNight: 180,
    minimumNights: 3,
    includedText: [
      'Jarný pobyt v prebúdzajúcej sa oravskej prírode',
      'Celý objekt pre max. 9 osôb',
      'Posteľná bielizeň, uteráky a drevo do krbu',
      'Využitie altánku, grilu a detského ihriska'
    ],
    note: 'Tradičné jarné sviatky v kruhu rodiny.',
    notes: 'Tradičné jarné sviatky v kruhu rodiny.'
  },
];

export const galleryImagesData: GalleryImage[] = [
  {
    id: 1,
    url: 'https://cdn.megau.eu/skalnicka/11181216503_f3e9c5c2.webp',
    title: 'Chata Skalnička v zimnej krajine',
    altText: 'Exteriér drevenej Chaty Skalnička obklopený snehom a oravskými lesmi',
    alt: 'Exteriér drevenej Chaty Skalnička obklopený snehom a oravskými lesmi',
    type: 'image',
    category: 'exterior',
    categoryLabel: 'Exteriér a zima',
    isHero: true,
    sortOrder: 1,
    span: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 2,
    url: 'https://cdn.megau.eu/skalnicka/11181216515_85a3d722.webp',
    title: 'Pohľad na chatu z prednej strany',
    altText: 'Drevená fasáda Chaty Skalnička v Nižnej s dreveným balkónom a terasou',
    alt: 'Drevená fasáda Chaty Skalnička v Nižnej s dreveným balkónom a terasou',
    type: 'image',
    category: 'exterior',
    categoryLabel: 'Exteriér',
    isHero: false,
    sortOrder: 2,
    span: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 3,
    url: 'https://cdn.megau.eu/skalnicka/11181216524_a9d3e857.webp',
    title: 'Záhrada a okolie chaty',
    altText: 'Veľký trávnatý pozemok s rozlohou 1500 metrov štvorcových v Studenej doline',
    alt: 'Veľký trávnatý pozemok s rozlohou 1500 metrov štvorcových v Studenej doline',
    type: 'image',
    category: 'surroundings',
    categoryLabel: 'Okolie a záhrada',
    isHero: false,
    sortOrder: 3,
    span: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 4,
    url: 'https://cdn.megau.eu/skalnicka/11181216533_e38418ff.webp',
    title: 'Spoločenská obývačka s krbom',
    altText: 'Útulný drevený interiér obývačky s krbom, sedacou súpravou a teplým osvetlením',
    alt: 'Útulný drevený interiér obývačky s krbom, sedacou súpravou a teplým osvetlením',
    type: 'image',
    category: 'interior',
    categoryLabel: 'Interiér',
    isHero: false,
    sortOrder: 4,
    span: 'md:col-span-2 md:row-span-1',
  },
  {
    id: 5,
    url: 'https://cdn.megau.eu/skalnicka/11181216543_b1bece74.webp',
    title: 'Jedálenská časť a prepojenie s kuchyňou',
    altText: 'Drevený jedálenský stôl pripravený pre celú rodinu alebo skupinu priateľov',
    alt: 'Drevený jedálenský stôl pripravený pre celú rodinu alebo skupinu priateľov',
    type: 'image',
    category: 'kitchen',
    categoryLabel: 'Kuchyňa a jedáleň',
    isHero: false,
    sortOrder: 5,
    span: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 6,
    url: 'https://cdn.megau.eu/skalnicka/11181216564_aabfa05d.webp',
    title: 'Spálňa v podkroví s balkónom',
    altText: 'Svetlá podkrovná spálňa s manželskou posteľou a výstupom na drevený balkón',
    alt: 'Svetlá podkrovná spálňa s manželskou posteľou a výstupom na drevený balkón',
    type: 'image',
    category: 'bedroom',
    categoryLabel: 'Spálne',
    isHero: false,
    sortOrder: 6,
    span: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 7,
    url: 'https://cdn.megau.eu/skalnicka/11181216578_bc3e5b3f.webp',
    title: 'Rodinná spálňa s viacerými lôžkami',
    altText: 'Priestranná spálňa pre rodiny s deťmi s manželským lôžkom a samostatnou posteľou',
    alt: 'Priestranná spálňa pre rodiny s deťmi s manželským lôžkom a samostatnou posteľou',
    type: 'image',
    category: 'bedroom',
    categoryLabel: 'Spálne',
    isHero: false,
    sortOrder: 7,
    span: 'md:col-span-2 md:row-span-1',
  },
  {
    id: 8,
    url: 'https://cdn.megau.eu/skalnicka/11181216641_b9bf7329.webp',
    title: 'Kúpeľňa a hygienické zázemie',
    altText: 'Čistá a moderná kúpeľňa s obkladom v drevenom štýle a sprchovým kútom',
    alt: 'Čistá a moderná kúpeľňa s obkladom v drevenom štýle a sprchovým kútom',
    type: 'image',
    category: 'bathroom',
    categoryLabel: 'Kúpeľne',
    isHero: false,
    sortOrder: 8,
    span: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 9,
    url: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1200',
    title: 'Vonkajší altánok a grilovanie v lete',
    altText: 'Zastrešený drevený altánok v záhrade s posedením pre letné grilovanie a varenie gulášu',
    alt: 'Zastrešený drevený altánok v záhrade s posedením pre letné grilovanie a varenie gulášu',
    type: 'image',
    category: 'exterior',
    categoryLabel: 'Terasa a altánok',
    isHero: false,
    sortOrder: 9,
    span: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 10,
    url: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&q=80&w=1200',
    title: 'Letná atmosféra a prechádzky v Studenej doline',
    altText: 'Slnečné lúky a ihličnaté lesy v okolí Nižnej a Roháčov počas letnej sezóny',
    alt: 'Slnečné lúky a ihličnaté lesy v okolí Nižnej a Roháčov počas letnej sezóny',
    type: 'image',
    category: 'surroundings',
    categoryLabel: 'Leto na Orave',
    isHero: false,
    sortOrder: 10,
    span: 'md:col-span-2 md:row-span-1',
  },
];

export const galleryItemsData = galleryImagesData;

export const quickFactsData = [
  { label: 'Kapacita', value: '7 lôžok + 2 prístelky' },
  { label: 'Spálne', value: '3 samostatné spálne' },
  { label: 'Kúpeľne', value: '2× kúpeľňa + 2× WC' },
  { label: 'Internet', value: 'Vysokorýchlostné WiFi' },
  { label: 'Kúrenie', value: 'Krb v obývačke, podlahové kúrenie, radiátory' },
  { label: 'Pozemok', value: 'Čiastočne oplotený, 1 500 m² s ihriskom' },
  { label: 'Zvieratá', value: 'Malé domáce zviera za poplatok 15 €' },
  { label: 'Parkovanie', value: 'Až 10 miest priamo pri objekte' },
];

export const faqData: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'Aká je maximálna kapacita chaty?',
    answer: 'Chata Skalnička má celkovú kapacitu až pre 9 osôb. K dispozícii sú 3 samostatné spálne v podkroví a na poschodí (2-lôžková, 3-lôžková s prístelkou a 3-lôžková s prístelkou a detskou postieľkou) + spoločenská obývačka na prízemí.',
    category: 'stay'
  },
  {
    id: 'faq-2',
    question: 'Kde presne sa chata nachádza a ako je dostupná?',
    answer: 'Chata sa nachádza v tichej časti Studenej doliny (osada Nižniansky Mlyn) pri obci Nižná na Orave. Prístup k objektu je bezproblémový po celý rok po udržiavanej asfaltovej ceste.',
    category: 'surroundings'
  },
  {
    id: 'faq-3',
    question: 'Je v chate krb a je palivové drevo zahrnuté v cene?',
    answer: 'Áno, v obývačke je plne funkčný vnútorný krb, ktorý vytvára príjemnú atmosféru a teplo. Palivové drevo do krbu aj do vonkajšieho ohniska/altánku je kompletne zahrnuté v cene pobytu bez doplatkov.',
    category: 'facilities'
  },
  {
    id: 'faq-4',
    question: 'Je možný pobyt so psom alebo iným domácim zvieraťom?',
    answer: 'Áno, pobyt s menším, čistotným a vychovaným domácim psíkom alebo mačkou je povolený za jednorazový poplatok 15 € za pobyt. Prosíme, uveďte domáce zviera vopred do poznámky v rezervačnom dopyte.',
    category: 'stay'
  },
  {
    id: 'faq-5',
    question: 'Aké sú možnosti parkovania pri chate?',
    answer: 'Priamo pred chatou na našom súkromnom pozemku je k dispozícii bezplatné parkovisko s kapacitou až pre 10 osobných áut, čo ocenia najmä skupiny viacerých rodín alebo priateľov.',
    category: 'facilities'
  },
  {
    id: 'faq-6',
    question: 'Aká je výška zálohy a vratnej kaucie za pobyt?',
    answer: 'Rezervácia sa stáva záväznou po uhradení zálohy vo výške 50 % z celkovej ceny pobytu. Pri nástupe na pobyt sa hradí zvyšná časť sumy a vratná kaucia vo výške 150 € na prípadné poškodenie majetku (kaucia sa vracia pri bezproblémovom odovzdaní objektu).',
    category: 'booking'
  },
  {
    id: 'faq-7',
    question: 'Aké sú storno podmienky pri zrušení rezervácie?',
    answer: 'Pri zrušení pobytu viac ako 30 dní pred nástupom vraciame 100 % zálohy. Pri zrušení 29 až 14 dní pred nástupom sa vracia 50 % zálohy. Pri zrušení menej ako 14 dní pred nástupom je záloha nevratná, v prípade vážnych dôvodov sa však vždy snažíme dohodnúť na náhradnom termíne.',
    category: 'booking'
  },
  {
    id: 'faq-8',
    question: 'V akom čase prebieha check-in (príchod) a check-out (odchod)?',
    answer: 'Štandardný check-in je od 14:00 do 18:00 a check-out do 10:00. V prípade, že pred alebo po vašom termíne nie je ďalšia rezervácia, radi vám po predchádzajúcej dohode vyjdeme v ústrety aj s individuálnym časom príchodu a odchodu.',
    category: 'booking'
  },
  {
    id: 'faq-9',
    question: 'Je k dispozícii detské vybavenie a ihrisko?',
    answer: 'Áno, pre rodiny s deťmi radi bezplatne pripravíme drevenú detskú postieľku a vysokú jedálenskú stoličku. V záhrade na oplotenom pozemku 1 500 m² je detské ihrisko so šmýkačkou, hojdačkou a preliezkami.',
    category: 'facilities'
  },
  {
    id: 'faq-10',
    question: 'Ako ďaleko sú najbližšie potraviny a reštaurácie?',
    answer: 'Najbližšie supermarkety (COOP Jednota, Tesco, Lidl v Tvrdošíne), reštaurácie a lekáreň sa nachádzajú v centre obce Nižná a susednej Tvrdošíne vo vzdialenosti približne 1,5 km až 4 km od chaty.',
    category: 'surroundings'
  },
  {
    id: 'faq-11',
    question: 'Sú v zimnom období potrebné snehové reťaze alebo zimné pneumatiky?',
    answer: 'Zimné pneumatiky sú v horskom prostredí Oravy v zime samozrejmosťou a zákonnou povinnosťou. Prístupová cesta k našej chate vedie po rovine a je pravidelne odhŕňaná, preto snehové reťaze spravidla nie sú potrebné, odporúčame ich však mať pre istotu vo výbave na výlety do vyšších polôh.',
    category: 'surroundings'
  },
  {
    id: 'faq-12',
    question: 'Je v chate kotlík na guláš a vonkajší gril?',
    answer: 'Áno, v záhradnom zastrešenom altánku s vonkajším krbom máte plne k dispozícii rošt na grilovanie, ohnisko aj kotlík na varenie tradičného kotlíkového gulášu spolu s trojnožkou a naberačkou.',
    category: 'facilities'
  },
  {
    id: 'faq-13',
    question: 'Aké sú podmienky pre vianočné, silvestrovské a veľkonočné pobyty?',
    answer: 'Sviatočné termíny majú stanovenú špecifickú cenu a minimálnu dĺžku pobytu (spravidla 3 alebo 4 noci). Vzhľadom na vysoký dopyt odporúčame rezervovať tieto termíny s niekoľkomesačným predstihom.',
    category: 'booking'
  },
];
