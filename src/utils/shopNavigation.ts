import { PRANA_CATEGORIES, type CategorySlug } from '../config/brandAssets';
import {
  CATEGORY_FEATURED_IMAGES,
  PRANA_COLLECTION_PIECES,
  type CollectionPiece,
} from '../config/collectionCatalog';

export const CATEGORY_STORAGE_KEY = 'prana_selected_category_v1';
export const HIGHLIGHT_PIECE_STORAGE_KEY = 'prana_highlighted_piece_v1';

export interface MegaMenuFormEntry {
  slug: CategorySlug;
  label: string;
  subtitle: string;
  count: number;
}

export interface MegaMenuIntentionEntry {
  id: string;
  label: string;
  note: string;
  categorySlug: Exclude<CategorySlug, 'all'>;
  pieceId: string;
}

export interface MegaMenuVisualCard {
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
  categorySlug: Exclude<CategorySlug, 'all'>;
  pieceId?: string;
}

export const SHOP_INTENTION_ENTRIES: readonly MegaMenuIntentionEntry[] = [
  {
    id: 'calm-stillness',
    label: 'Calm & Stillness',
    note: 'Amethyst & Selenite',
    categorySlug: 'bracelets',
    pieceId: 'bracelets-1',
  },
  {
    id: 'grounding-protection',
    label: 'Grounding & Protection',
    note: 'Rudraksha & Karungali',
    categorySlug: 'neckwear',
    pieceId: 'neckwear-2',
  },
  {
    id: 'abundance-clarity',
    label: 'Abundance & Clarity',
    note: 'Zibu, Tree & Pyrite',
    categorySlug: 'other',
    pieceId: 'other-3',
  },
] as const;

export function normalizeCategorySlug(raw: string | null | undefined): CategorySlug {
  const clean = raw?.trim().toLowerCase();
  if (clean === 'chains') return 'neckwear';
  if (clean === 'rings' || clean === 'others' || clean === 'other') return 'other';
  if (clean === 'bracelets') return 'bracelets';
  if (clean === 'neckwear') return 'neckwear';
  return 'all';
}

export function getMegaMenuForms(): readonly MegaMenuFormEntry[] {
  return [
    {
      slug: 'all',
      label: 'All Collection',
      subtitle: 'Complete curated showcase',
      count: PRANA_COLLECTION_PIECES.length,
    },
    ...PRANA_CATEGORIES.map((category) => ({
      slug: category.slug,
      label: category.name,
      subtitle:
        category.slug === 'bracelets'
          ? 'Daily natural stone wraps'
          : category.slug === 'neckwear'
            ? 'Rudraksha, Karungali & chains'
            : 'Zibu coins, trees & raw crystals',
      count: PRANA_COLLECTION_PIECES.filter(
        (piece) => piece.categorySlug === category.slug,
      ).length,
    })),
  ];
}

export function getMegaMenuPiecesForForm(
  form: CategorySlug,
): readonly CollectionPiece[] {
  if (form === 'all') {
    const featuredIds = [
      'bracelets-1',
      'bracelets-3',
      'neckwear-1',
      'neckwear-2',
      'other-1',
      'other-2',
      'other-3',
      'other-4',
    ];
    return featuredIds
      .map((id) => PRANA_COLLECTION_PIECES.find((piece) => piece.id === id))
      .filter((piece): piece is CollectionPiece => Boolean(piece));
  }

  return PRANA_COLLECTION_PIECES.filter(
    (piece) => piece.categorySlug === form,
  );
}

export function getMegaMenuVisualCards(
  form: CategorySlug,
): readonly MegaMenuVisualCard[] {
  if (form === 'all') {
    return [
      {
        id: 'card-bracelets',
        kicker: '01 · Form',
        title: 'Bracelets',
        subtitle: 'Amethyst, Labradorite & Ocean Jasper',
        imageSrc: CATEGORY_FEATURED_IMAGES.bracelets.src,
        imageAlt: CATEGORY_FEATURED_IMAGES.bracelets.alt,
        categorySlug: 'bracelets',
      },
      {
        id: 'card-neckwear',
        kicker: '02 · Form',
        title: 'Neckwear',
        subtitle: 'Rudraksha & Karungali Malas',
        imageSrc: CATEGORY_FEATURED_IMAGES.neckwear.src,
        imageAlt: CATEGORY_FEATURED_IMAGES.neckwear.alt,
        categorySlug: 'neckwear',
      },
      {
        id: 'card-other',
        kicker: '03 · Form',
        title: 'Others',
        subtitle: 'Zibu Coin, 7 Chakra Tree & Pyrite',
        imageSrc: CATEGORY_FEATURED_IMAGES.other.src,
        imageAlt: CATEGORY_FEATURED_IMAGES.other.alt,
        categorySlug: 'other',
      },
    ];
  }

  if (form === 'bracelets') {
    const first = PRANA_COLLECTION_PIECES.find((p) => p.id === 'bracelets-1');
    const second = PRANA_COLLECTION_PIECES.find((p) => p.id === 'bracelets-2');
    const third = PRANA_COLLECTION_PIECES.find((p) => p.id === 'bracelets-3');
    return [first, second, third]
      .filter((p): p is CollectionPiece => Boolean(p))
      .map((piece) => ({
        id: `card-${piece.id}`,
        kicker: `Bracelets · ${piece.slotNumber}`,
        title: piece.name,
        subtitle: piece.stoneNote,
        imageSrc: piece.imageSrc,
        imageAlt: piece.imageAlt,
        categorySlug: 'bracelets',
        pieceId: piece.id,
      }));
  }

  if (form === 'neckwear') {
    const first = PRANA_COLLECTION_PIECES.find((p) => p.id === 'neckwear-1');
    const second = PRANA_COLLECTION_PIECES.find((p) => p.id === 'neckwear-2');
    const third = PRANA_COLLECTION_PIECES.find((p) => p.id === 'chains-2');
    return [first, second, third]
      .filter((p): p is CollectionPiece => Boolean(p))
      .map((piece) => ({
        id: `card-${piece.id}`,
        kicker: `Neckwear · ${piece.slotNumber}`,
        title: piece.name,
        subtitle: piece.stoneNote,
        imageSrc: piece.imageSrc,
        imageAlt: piece.imageAlt,
        categorySlug: 'neckwear',
        pieceId: piece.id,
      }));
  }

  const first = PRANA_COLLECTION_PIECES.find((p) => p.id === 'other-1');
  const second = PRANA_COLLECTION_PIECES.find((p) => p.id === 'other-2');
  const third = PRANA_COLLECTION_PIECES.find((p) => p.id === 'other-3');
  return [first, second, third]
    .filter((p): p is CollectionPiece => Boolean(p))
    .map((piece) => ({
      id: `card-${piece.id}`,
      kicker: `Others · ${piece.slotNumber}`,
      title: piece.name,
      subtitle: piece.stoneNote,
      imageSrc: piece.imageSrc,
      imageAlt: piece.imageAlt,
      categorySlug: 'other',
      pieceId: piece.id,
    }));
}

export function persistShopSelection(
  category: CategorySlug,
  pieceId: string | null = null,
): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.sessionStorage.setItem(CATEGORY_STORAGE_KEY, category);
    if (pieceId) {
      window.sessionStorage.setItem(HIGHLIGHT_PIECE_STORAGE_KEY, pieceId);
    } else {
      window.sessionStorage.removeItem(HIGHLIGHT_PIECE_STORAGE_KEY);
    }
  } catch {
    // Ignore storage restriction cleanly
  }
}

export function readInitialShopCategory(
  search = typeof window !== 'undefined' ? window.location.search : '',
): CategorySlug {
  if (search) {
    const params = new URLSearchParams(search);
    const paramCategory = params.get('category');
    if (paramCategory) {
      return normalizeCategorySlug(paramCategory);
    }
  }

  if (typeof window === 'undefined') {
    return 'all';
  }
  try {
    const saved = window.sessionStorage.getItem(CATEGORY_STORAGE_KEY);
    return normalizeCategorySlug(saved);
  } catch {
    return 'all';
  }
}

export function consumeInitialHighlightedPieceId(): string | null {
  if (typeof window === 'undefined') {
    return null;
  }
  try {
    const pieceId = window.sessionStorage.getItem(HIGHLIGHT_PIECE_STORAGE_KEY);
    if (pieceId) {
      window.sessionStorage.removeItem(HIGHLIGHT_PIECE_STORAGE_KEY);
      return pieceId;
    }
  } catch {
    // Ignore storage restriction cleanly
  }
  return null;
}
