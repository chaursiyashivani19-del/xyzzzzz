export type BottleSilhouette = 'monolith' | 'fluted' | 'faceted' | 'apothecary';

export interface OlfactoryNote {
  name: string;
  origin: string;
  descriptor: string;
  intensity: number; // 1-100
}

export interface FragranceSize {
  ml: number;
  flOz: string;
  price: number;
  sku: string;
}

export interface Fragrance {
  id: string;
  slug: string;
  code: string;
  name: string;
  subtitle: string;
  concentration: string;
  oilPercentage: string;
  batchCode: string;
  silhouette: BottleSilhouette;
  glassTint: string;
  liquidColor: string;
  capFinish: 'mirror' | 'brushed' | 'titanium' | 'obsidian-chrome';
  tagline: string;
  story: string;
  inspiration: string;
  moodTags: string[];
  sizes: FragranceSize[];
  notes: {
    top: OlfactoryNote[];
    heart: OlfactoryNote[];
    base: OlfactoryNote[];
  };
  specs: {
    sillage: string;
    longevity: string;
    temperature: string;
    vesselWeight: string;
  };
}

export const FRAGRANCES: Fragrance[] = [
  {
    id: 'no-01',
    slug: 'ombre-de-fer',
    code: 'NO. 01',
    name: 'OMBRE DE FER',
    subtitle: 'Extrait de Parfum',
    concentration: 'EXTRAIT DE PARFUM',
    oilPercentage: '34%',
    batchCode: 'NV-26-014A',
    silhouette: 'monolith',
    glassTint: '#16171b',
    liquidColor: '#09090b',
    capFinish: 'brushed',
    tagline: 'Cold steel forged over smoked iris and mineral vetiver.',
    story:
      'Born from the silence of a midnight foundry in northern Paris, Ombre de Fer captures the tension between freezing metallic air and smoldering botanical roots. An austere architectural composition that clings to wool and skin like brushed graphite.',
    inspiration:
      'Brutalist steel beams cooling in rain, black cardamom crushed in a stone mortar, and nocturnal rain on wet basalt.',
    moodTags: ['METALLIC', 'SMOKED IRIS', 'MINERAL'],
    sizes: [
      { ml: 50, flOz: '1.7 FL.OZ', price: 320, sku: 'NV01-50' },
      { ml: 100, flOz: '3.4 FL.OZ', price: 460, sku: 'NV01-100' },
    ],
    notes: {
      top: [
        {
          name: 'Cold Iron Accord',
          origin: 'Synthetic Mineral Capture',
          descriptor: 'Crisp ozone, wet slate, metallic edge',
          intensity: 88,
        },
        {
          name: 'Black Cardamom',
          origin: 'Sikkim, Smoke-Dried',
          descriptor: 'Resinous camphor, dark spice',
          intensity: 76,
        },
        {
          name: 'Silver Aldehydes',
          origin: 'Grasse Molecular Lab',
          descriptor: 'Sharp luminous chill',
          intensity: 82,
        },
      ],
      heart: [
        {
          name: 'Smoked Iris Pallida',
          origin: 'Florence, 3-Year Aged',
          descriptor: 'Powdery marble, dry root',
          intensity: 92,
        },
        {
          name: 'Graphite Cedar',
          origin: 'Atlas Mountains',
          descriptor: 'Pencil shaving, dry architectural timber',
          intensity: 78,
        },
      ],
      base: [
        {
          name: 'Mineral Vetiver',
          origin: 'Haiti, Fractionated',
          descriptor: 'Earthy soot, flint smoke',
          intensity: 94,
        },
        {
          name: 'Obsidian Ambergris',
          origin: 'Botanical Tincture',
          descriptor: 'Saline skin, dark oceanic mineral',
          intensity: 86,
        },
      ],
    },
    specs: {
      sillage: 'Architectural / Pronounced',
      longevity: '12 – 16 Hours',
      temperature: 'Cool / Nocturnal',
      vesselWeight: '410g Hand-Finished Crystal',
    },
  },
  {
    id: 'no-02',
    slug: 'verre-fume',
    code: 'NO. 02',
    name: 'VERRE FUMÉ',
    subtitle: 'Extrait de Parfum',
    concentration: 'EXTRAIT DE PARFUM',
    oilPercentage: '30%',
    batchCode: 'NV-26-029B',
    silhouette: 'fluted',
    glassTint: '#1f2026',
    liquidColor: '#0e0e11',
    capFinish: 'mirror',
    tagline: 'Smoked violet leaf suspended inside frozen bergamot and birch tar.',
    story:
      'Verre Fumé studies the transparency of darkened crystal. Sharp Calabria bergamot meets scorched silver birch and damp violet leaf, creating a translucent halo of silver smoke that sharpens as the night deepens.',
    inspiration:
      'Hand-blown smoked glass cooling over ash beds, translucent mist drifting across obsidian mirrors.',
    moodTags: ['SMOKED GLASS', 'BIRCH TAR', 'CHILLED CITRUS'],
    sizes: [
      { ml: 50, flOz: '1.7 FL.OZ', price: 295, sku: 'NV02-50' },
      { ml: 100, flOz: '3.4 FL.OZ', price: 430, sku: 'NV02-100' },
    ],
    notes: {
      top: [
        {
          name: 'Frozen Bergamot',
          origin: 'Calabria, Cold-Pressed',
          descriptor: 'Crisp bitter rind, icy clarity',
          intensity: 84,
        },
        {
          name: 'White Elemi',
          origin: 'Luzon Resin',
          descriptor: 'Peppery incense mist',
          intensity: 70,
        },
      ],
      heart: [
        {
          name: 'Smoked Violet Leaf',
          origin: 'Egypt Absolute',
          descriptor: 'Dark metallic green, wet stone',
          intensity: 89,
        },
        {
          name: 'Silver Birch Tar',
          origin: 'Northern Karelia',
          descriptor: 'Charred bark, austere leather',
          intensity: 85,
        },
      ],
      base: [
        {
          name: 'Guaiac Charcoal',
          origin: 'Paraguay Heartwood',
          descriptor: 'Creamy smoke, dark ember',
          intensity: 90,
        },
        {
          name: 'Crystal White Musk',
          origin: 'Pure Macrocyclic',
          descriptor: 'Weightless metallic skin veil',
          intensity: 80,
        },
      ],
    },
    specs: {
      sillage: 'Intimate to Moderate Aura',
      longevity: '10 – 14 Hours',
      temperature: 'Crisp / All-Season',
      vesselWeight: '385g Fluted Smoked Glass',
    },
  },
  {
    id: 'no-03',
    slug: 'mercure-blanc',
    code: 'NO. 03',
    name: 'MERCURE BLANC',
    subtitle: 'Extrait de Parfum',
    concentration: 'EXTRAIT DE PARFUM',
    oilPercentage: '32%',
    batchCode: 'NV-26-041C',
    silhouette: 'faceted',
    glassTint: '#25262e',
    liquidColor: '#121318',
    capFinish: 'obsidian-chrome',
    tagline: 'Liquid silver aldehydes and incense tears over cold labdanum.',
    story:
      'An experimental study in reflective light. Mercure Blanc opens with a blinding flash of crushed black pepper and high-altitude aldehydes before settling into cathedral incense and glassy silver-grey resins.',
    inspiration:
      'Liquid mercury pooling on polished slate, reflected moonlight off titanium sculptures.',
    moodTags: ['LIQUID CHROME', 'INCENSE', 'ALDEHYDIC'],
    sizes: [
      { ml: 50, flOz: '1.7 FL.OZ', price: 340, sku: 'NV03-50' },
      { ml: 100, flOz: '3.4 FL.OZ', price: 490, sku: 'NV03-100' },
    ],
    notes: {
      top: [
        {
          name: 'Crushed Black Pepper',
          origin: 'Madagascar CO2',
          descriptor: 'Electric dry heat, crisp crackle',
          intensity: 86,
        },
        {
          name: 'Mercury Aldehydes',
          origin: 'Proprietary Accord',
          descriptor: 'Mirror-bright metallic lift',
          intensity: 93,
        },
      ],
      heart: [
        {
          name: 'Omani Frankincense',
          origin: 'Dhofar Sacra Tears',
          descriptor: 'Sacred silver smoke, mineral pine',
          intensity: 95,
        },
        {
          name: 'Metallic Geranium',
          origin: 'Bourbon Distillate',
          descriptor: 'Sharp rose-tin stem',
          intensity: 74,
        },
      ],
      base: [
        {
          name: 'Liquid Labdanum',
          origin: 'Andalusia Cistus',
          descriptor: 'Dark resinous suede, warm tar',
          intensity: 88,
        },
        {
          name: 'Silver Cashmeran',
          origin: 'Molecular Isolate',
          descriptor: 'Velvet concrete, dry musk',
          intensity: 82,
        },
      ],
    },
    specs: {
      sillage: 'Luminous / High Projection',
      longevity: '14 – 18 Hours',
      temperature: 'Architectural / Evening',
      vesselWeight: '435g Faceted Monolith',
    },
  },
  {
    id: 'no-04',
    slug: 'sepulture-dargent',
    code: 'NO. 04',
    name: "SÉPULTURE D'ARGENT",
    subtitle: 'Reserve Extrait',
    concentration: 'RESERVE EXTRAIT',
    oilPercentage: '38%',
    batchCode: 'NV-26-007R',
    silhouette: 'apothecary',
    glassTint: '#111114',
    liquidColor: '#060608',
    capFinish: 'titanium',
    tagline: 'Burnt myrrh, dark oud noir, and black saffron sealed in cold suede.',
    story:
      "The deepest concentration in the NOCTIVÈRE archive. Sépulture d'Argent strips away every ornamental floral to leave only sacred burnt myrrh, smoked oud wood, and dark suede cooled by an austere mineral breath.",
    inspiration:
      'Monolithic vaults of blackened stone, ancient silver reliquaries, and ember smoke lingering in winter air.',
    moodTags: ['RESERVE 38%', 'BURNT MYRRH', 'OUD NOIR'],
    sizes: [
      { ml: 50, flOz: '1.7 FL.OZ', price: 390, sku: 'NV04-50' },
      { ml: 100, flOz: '3.4 FL.OZ', price: 560, sku: 'NV04-100' },
    ],
    notes: {
      top: [
        {
          name: 'Black Saffron Thread',
          origin: 'Khorasan Reserve',
          descriptor: 'Inky leather, bitter metallic spice',
          intensity: 90,
        },
        {
          name: 'Charred Juniper',
          origin: 'Highland Berry Oil',
          descriptor: 'Cold resinous snap',
          intensity: 75,
        },
      ],
      heart: [
        {
          name: 'Burnt Myrrh',
          origin: 'Somali Tears',
          descriptor: 'Bitter balsamic smoke, dark lacquer',
          intensity: 96,
        },
        {
          name: 'Graphite Accord',
          origin: 'Atelier Archive',
          descriptor: 'Dry carbon, mineral stillness',
          intensity: 88,
        },
      ],
      base: [
        {
          name: 'Oud Noir',
          origin: 'Cultivated Assam',
          descriptor: 'Dense nocturnal wood, zero sweetness',
          intensity: 98,
        },
        {
          name: 'Cold Suede',
          origin: 'Botanical Leather Base',
          descriptor: 'Supple matte shadow',
          intensity: 91,
        },
      ],
    },
    specs: {
      sillage: 'Monolithic / Commanding',
      longevity: '18+ Hours',
      temperature: 'Nocturnal / Winter',
      vesselWeight: '460g Heavy Apothecary Cube',
    },
  },
];

export const OLFACTORY_PILLARS = [
  {
    tier: '01 / TOP NOTES',
    title: 'THE FIRST FRACTURE',
    subtitle: '00 — 20 MINUTES',
    description:
      'Volatile metallic aldehydes, chilled Calabria bergamot, and crushed black pepper flash against the skin like light grazing brushed titanium.',
    elements: [
      { label: 'Cold Iron Accord', detail: 'Ozone · Wet Basalt · Mineral Spark' },
      { label: 'Mercury Aldehydes', detail: 'High-Altitude Refraction · Silver Mist' },
      { label: 'Frozen Bergamot', detail: 'Bitter Rind · Crystalline Volatility' },
    ],
  },
  {
    tier: '02 / HEART NOTES',
    title: 'ARCHITECTURAL CORE',
    subtitle: '20 MINUTES — 04 HOURS',
    description:
      'Aged Florentine iris, Omani frankincense tears, and smoked violet leaf construct the structural silhouette — dense, dry, and sculptural.',
    elements: [
      { label: 'Smoked Iris Pallida', detail: '3-Year Aged Root · Stone Powder' },
      { label: 'Omani Frankincense', detail: 'Dhofar Tears · Vertical Smoke' },
      { label: 'Silver Birch Tar', detail: 'Charred Timber · Austere Shadow' },
    ],
  },
  {
    tier: '03 / BASE NOTES',
    title: 'OBSIDIAN PERSISTENCE',
    subtitle: '04 — 18+ HOURS',
    description:
      'Fractionated Haitian vetiver, cultivated Assam oud noir, and cold suede anchor the composition into a lingering monochrome aura.',
    elements: [
      { label: 'Oud Noir', detail: 'Cultivated Resin · Dark Timber' },
      { label: 'Mineral Vetiver', detail: 'Flint Smoke · Nocturnal Earth' },
      { label: 'Obsidian Ambergris', detail: 'Saline Veil · Skin Architecture' },
    ],
  },
];
