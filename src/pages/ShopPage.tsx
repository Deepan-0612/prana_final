import type { CategorySlug } from '../config/brandAssets';
import { CollectionSection } from '../components/home/CollectionSection';

interface ShopPageProps {
  selectedCategory: CategorySlug;
  onSelectCategory: (category: CategorySlug) => void;
  highlightedPieceId?: string | null;
}

export function ShopPage({
  selectedCategory,
  onSelectCategory,
  highlightedPieceId = null,
}: ShopPageProps) {
  return (
    <CollectionSection
      selectedCategory={selectedCategory}
      onSelectCategory={onSelectCategory}
      highlightedPieceId={highlightedPieceId}
    />
  );
}
