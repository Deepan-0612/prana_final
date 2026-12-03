import type { CategorySlug } from './brandAssets';

const braceletAmethystImg = './assets/images/prana_bracelet_amethyst_1796035316415.jpg';
const braceletLabradoriteImg = './assets/images/prana_bracelet_labradorite_1796035317963.jpg';
const chainAmethystImg = './assets/images/prana_chain_amethyst_1796035317959.jpg';
const chainJasperImg = './assets/images/prana_chain_jasper_1796035318072.jpg';
const ringOnyxImg = './assets/images/prana_ring_onyx_1796035319615.jpg';
const ringQuartzImg = './assets/images/prana_ring_quartz_1796035320176.jpg';

const neckwearRudrakshaImg = './assets/images/prana_neckwear_rudraksha_1796322259429.jpg';
const neckwearKarungaliImg = './assets/images/prana_neckwear_karungali_1796322251448.jpg';
const otherZibuCoinImg = './assets/images/prana_other_zibu_coin_1796322250848.jpg';
const otherChakraTreeImg = './assets/images/prana_other_chakra_tree_1796322271076.jpg';
const otherPyriteStoneImg = './assets/images/prana_other_pyrite_stone_1796322249400.jpg';
const otherSeleniteStoneImg = './assets/images/prana_other_selenite_stone_1796322256346.jpg';

export interface CollectionPiece {
  id: string;
  slotNumber: string;
  categorySlug: Exclude<CategorySlug, 'all'>;
  categoryName: string;
  name: string;
  stoneNote: string;
  imageSrc: string;
  imageAlt: string;
  fits: readonly string[];
  defaultFit: string;
}

const BRACELET_FITS = [
  '15 cm · Small',
  '17 cm · Medium',
  '19 cm · Large',
] as const;

const MALA_FITS = [
  '108 Beads · Traditional',
  '54 Beads · Compact',
  '20 in · Collarbone',
] as const;

const CHAIN_FITS = [
  '18 in · Collarbone',
  '20 in · Classic',
  '22 in · Relaxed',
] as const;

const COIN_FITS = [
  'Single Coin · Pocket',
  '3 Coins · Ritual Set',
  'Gift Boxed',
] as const;

const TREE_FITS = [
  '100 Beads · Desk Size',
  '200 Beads · Medium',
  '300 Beads · Altar Size',
] as const;

const STONE_FITS = [
  'Raw Pocket · 50 g',
  'Desk Cluster · 120 g',
  'Altar Specimen · 250 g',
] as const;

const RING_FITS = ['US 6', 'US 7', 'US 8', 'Custom Size'] as const;

export const COASTAL_BRACELET_IMG =
  './assets/aistudio/prana_background_57270187.jpeg';

export const CATEGORY_FEATURED_IMAGES: Record<
  Exclude<CategorySlug, 'all'>,
  { src: string; alt: string }
> = {
  bracelets: {
    src: braceletAmethystImg,
    alt: 'Amethyst Stillness beaded bracelet with brushed sterling spacer beads',
  },
  neckwear: {
    src: neckwearRudrakshaImg,
    alt: 'Authentic 5-Mukhi Rudraksha mala neckwear coiled on pale travertine stone',
  },
  other: {
    src: otherChakraTreeImg,
    alt: 'Handcrafted 7 Chakra crystal tree on raw natural stone base',
  },
};

export const STONE_STUDIO_PHOTO_MAP: Record<string, string> = {
  'ocean-jasper': COASTAL_BRACELET_IMG,
  amethyst: braceletAmethystImg,
  labradorite: braceletLabradoriteImg,
  'smoky-quartz': ringQuartzImg,
  howlite: braceletLabradoriteImg,
};

export const PRANA_COLLECTION_PIECES: readonly CollectionPiece[] = [
  // Bracelets (8 curated compositions; first 4 appear in "All")
  {
    id: 'bracelets-1',
    slotNumber: '01',
    categorySlug: 'bracelets',
    categoryName: 'Bracelets',
    name: 'Amethyst Stillness Bracelet',
    stoneNote: 'Violet Amethyst · Brushed Sterling',
    imageSrc: braceletAmethystImg,
    imageAlt: 'Amethyst Stillness natural stone beaded bracelet on travertine',
    fits: BRACELET_FITS,
    defaultFit: BRACELET_FITS[1],
  },
  {
    id: 'bracelets-2',
    slotNumber: '02',
    categorySlug: 'bracelets',
    categoryName: 'Bracelets',
    name: 'Labradorite & Howlite Bracelet',
    stoneNote: 'Slate Labradorite · White Howlite',
    imageSrc: braceletLabradoriteImg,
    imageAlt: 'Labradorite and matte white howlite beaded bracelet',
    fits: BRACELET_FITS,
    defaultFit: BRACELET_FITS[1],
  },
  {
    id: 'bracelets-3',
    slotNumber: '03',
    categorySlug: 'bracelets',
    categoryName: 'Bracelets',
    name: 'Ocean Jasper Coastal Bracelet',
    stoneNote: 'Orbicular Ocean Jasper · Hand-Strung',
    imageSrc: COASTAL_BRACELET_IMG,
    imageAlt: 'Ocean Jasper natural beaded bracelet resting on coastal driftwood',
    fits: BRACELET_FITS,
    defaultFit: BRACELET_FITS[1],
  },
  {
    id: 'bracelets-4',
    slotNumber: '04',
    categorySlug: 'bracelets',
    categoryName: 'Bracelets',
    name: 'Amethyst Twin-Spacer Bracelet',
    stoneNote: 'Natural Quartz · Satin Finish',
    imageSrc: braceletAmethystImg,
    imageAlt: 'Amethyst Twin-Spacer stone bracelet with satin silver spacers',
    fits: BRACELET_FITS,
    defaultFit: BRACELET_FITS[1],
  },
  {
    id: 'bracelets-5',
    slotNumber: '05',
    categorySlug: 'bracelets',
    categoryName: 'Bracelets',
    name: 'White Howlite Calm Bracelet',
    stoneNote: 'Porcelain Howlite · Silver Clasp',
    imageSrc: braceletLabradoriteImg,
    imageAlt: 'White Howlite and labradorite clasp bracelet',
    fits: BRACELET_FITS,
    defaultFit: BRACELET_FITS[1],
  },
  {
    id: 'bracelets-6',
    slotNumber: '06',
    categorySlug: 'bracelets',
    categoryName: 'Bracelets',
    name: 'Driftwood Jasper Earth Bracelet',
    stoneNote: 'Coastal Jasper · Warm Earth Tones',
    imageSrc: COASTAL_BRACELET_IMG,
    imageAlt: 'Driftwood Jasper earth-toned beaded bracelet',
    fits: BRACELET_FITS,
    defaultFit: BRACELET_FITS[1],
  },
  {
    id: 'bracelets-7',
    slotNumber: '07',
    categorySlug: 'bracelets',
    categoryName: 'Bracelets',
    name: 'Deep Violet Clarity Bracelet',
    stoneNote: '8 mm Amethyst · Daily Wear',
    imageSrc: braceletAmethystImg,
    imageAlt: 'Deep Violet Clarity amethyst stone bracelet',
    fits: BRACELET_FITS,
    defaultFit: BRACELET_FITS[1],
  },
  {
    id: 'bracelets-8',
    slotNumber: '08',
    categorySlug: 'bracelets',
    categoryName: 'Bracelets',
    name: 'Misty Feldspar Focus Bracelet',
    stoneNote: 'Labradorite Sheen · Matte Stone',
    imageSrc: braceletLabradoriteImg,
    imageAlt: 'Misty Feldspar Focus labradorite beaded bracelet',
    fits: BRACELET_FITS,
    defaultFit: BRACELET_FITS[1],
  },

  // Neckwear (8 curated compositions; Rudraksha & Karungali Mala featured upfront)
  {
    id: 'neckwear-1',
    slotNumber: '01',
    categorySlug: 'neckwear',
    categoryName: 'Neckwear',
    name: 'Rudraksha Mala',
    stoneNote: 'Authentic 5-Mukhi Rudraksha · Hand-Knotted',
    imageSrc: neckwearRudrakshaImg,
    imageAlt: 'Authentic 5-Mukhi Rudraksha bead mala necklace on pale travertine',
    fits: MALA_FITS,
    defaultFit: MALA_FITS[0],
  },
  {
    id: 'neckwear-2',
    slotNumber: '02',
    categorySlug: 'neckwear',
    categoryName: 'Neckwear',
    name: 'Karungali Mala',
    stoneNote: 'Sacred Black Ebony Wood · Grounding Mala',
    imageSrc: neckwearKarungaliImg,
    imageAlt: 'Matte black Karungali ebony wood 108-bead mala necklace',
    fits: MALA_FITS,
    defaultFit: MALA_FITS[0],
  },
  {
    id: 'neckwear-3',
    slotNumber: '03',
    categorySlug: 'neckwear',
    categoryName: 'Neckwear',
    name: '5-Mukhi Rudraksha Everyday Mala',
    stoneNote: 'Natural Seed Beads · Satin Tassel',
    imageSrc: neckwearRudrakshaImg,
    imageAlt: '5-Mukhi Rudraksha everyday spiritual necklace',
    fits: MALA_FITS,
    defaultFit: MALA_FITS[1],
  },
  {
    id: 'neckwear-4',
    slotNumber: '04',
    categorySlug: 'neckwear',
    categoryName: 'Neckwear',
    name: 'Karungali Classic Bead Necklace',
    stoneNote: 'Unpolished Ebony Grain · Protection',
    imageSrc: neckwearKarungaliImg,
    imageAlt: 'Karungali classic matte black ebony bead neckwear',
    fits: MALA_FITS,
    defaultFit: MALA_FITS[1],
  },
  {
    id: 'chains-1',
    slotNumber: '05',
    categorySlug: 'neckwear',
    categoryName: 'Neckwear',
    name: 'Amethyst Cabochon Pendant Chain',
    stoneNote: 'Sterling Silver · Oval Amethyst',
    imageSrc: chainAmethystImg,
    imageAlt: 'Amethyst cabochon sterling silver pendant neckwear',
    fits: CHAIN_FITS,
    defaultFit: CHAIN_FITS[1],
  },
  {
    id: 'chains-2',
    slotNumber: '06',
    categorySlug: 'neckwear',
    categoryName: 'Neckwear',
    name: 'Ocean Jasper Vermeil Talisman',
    stoneNote: 'Warm Gold Vermeil · Teal Jasper',
    imageSrc: chainJasperImg,
    imageAlt: 'Ocean Jasper teardrop talisman neckwear on warm gold chain',
    fits: CHAIN_FITS,
    defaultFit: CHAIN_FITS[1],
  },
  {
    id: 'chains-3',
    slotNumber: '07',
    categorySlug: 'neckwear',
    categoryName: 'Neckwear',
    name: 'Purple Quartz Fine Link Chain',
    stoneNote: 'Translucent Quartz · Fine Silver',
    imageSrc: chainAmethystImg,
    imageAlt: 'Fine sterling link neckwear with oval amethyst charm',
    fits: CHAIN_FITS,
    defaultFit: CHAIN_FITS[1],
  },
  {
    id: 'chains-4',
    slotNumber: '08',
    categorySlug: 'neckwear',
    categoryName: 'Neckwear',
    name: 'Tidal Jasper Medallion Chain',
    stoneNote: 'Natural Banded Stone · Vermeil',
    imageSrc: chainJasperImg,
    imageAlt: 'Tidal Jasper medallion neckwear crafted in warm vermeil',
    fits: CHAIN_FITS,
    defaultFit: CHAIN_FITS[1],
  },

  // Others (Zibu Coin, 7 Chakra Tree, Pyrite Stone & spiritual keepsakes)
  {
    id: 'other-1',
    slotNumber: '01',
    categorySlug: 'other',
    categoryName: 'Others',
    name: 'Zibu Coin',
    stoneNote: 'Sacred Engraved Symbol · Pocket Talisman',
    imageSrc: otherZibuCoinImg,
    imageAlt: 'Engraved golden Zibu sacred abundance coin on travertine stone',
    fits: COIN_FITS,
    defaultFit: COIN_FITS[0],
  },
  {
    id: 'other-2',
    slotNumber: '02',
    categorySlug: 'other',
    categoryName: 'Others',
    name: '7 Chakra Tree',
    stoneNote: 'Natural Crystal Leaves · Quartz Cluster Base',
    imageSrc: otherChakraTreeImg,
    imageAlt: 'Handcrafted 7 Chakra gemstone crystal tree on raw quartz base',
    fits: TREE_FITS,
    defaultFit: TREE_FITS[1],
  },
  {
    id: 'other-3',
    slotNumber: '03',
    categorySlug: 'other',
    categoryName: 'Others',
    name: 'Pyrite Stone',
    stoneNote: 'Raw Golden Iron Pyrite · Abundance Crystal',
    imageSrc: otherPyriteStoneImg,
    imageAlt: 'Raw shimmering metallic golden Pyrite crystal cluster stone',
    fits: STONE_FITS,
    defaultFit: STONE_FITS[0],
  },
  {
    id: 'other-4',
    slotNumber: '04',
    categorySlug: 'other',
    categoryName: 'Others',
    name: 'Selenite & Clear Quartz Set',
    stoneNote: 'Energy Cleansing Stone · Natural Crystal',
    imageSrc: otherSeleniteStoneImg,
    imageAlt: 'Luminous Satin Spar Selenite palm stone and clear quartz cluster',
    fits: STONE_FITS,
    defaultFit: STONE_FITS[0],
  },
  {
    id: 'other-5',
    slotNumber: '05',
    categorySlug: 'other',
    categoryName: 'Others',
    name: 'Pyrite Prosperity Altar Cluster',
    stoneNote: 'Natural Cubic Facets · Desk & Studio Stone',
    imageSrc: otherPyriteStoneImg,
    imageAlt: 'Golden cubic Pyrite desk cluster stone on travertine',
    fits: STONE_FITS,
    defaultFit: STONE_FITS[1],
  },
  {
    id: 'other-6',
    slotNumber: '06',
    categorySlug: 'other',
    categoryName: 'Others',
    name: 'Sacred Zibu Intention Coin',
    stoneNote: 'Antique Brass Finish · Daily Carry',
    imageSrc: otherZibuCoinImg,
    imageAlt: 'Antique brass Zibu symbol pocket keepsake coin',
    fits: COIN_FITS,
    defaultFit: COIN_FITS[1],
  },
  {
    id: 'rings-1',
    slotNumber: '07',
    categorySlug: 'other',
    categoryName: 'Others',
    name: 'Black Onyx Signet Ring',
    stoneNote: 'Brushed Sterling · Deep Onyx',
    imageSrc: ringOnyxImg,
    imageAlt: 'Brushed sterling silver signet ring set with black onyx cabochon',
    fits: RING_FITS,
    defaultFit: RING_FITS[1],
  },
  {
    id: 'rings-2',
    slotNumber: '08',
    categorySlug: 'other',
    categoryName: 'Others',
    name: 'Smoky Quartz Vermeil Ring',
    stoneNote: 'Hammered Vermeil · Faceted Quartz',
    imageSrc: ringQuartzImg,
    imageAlt: 'Hammered warm gold ring set with oval smoky quartz',
    fits: RING_FITS,
    defaultFit: RING_FITS[1],
  },
] as const;
