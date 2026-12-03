import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { CategorySlug } from '../../config/brandAssets';
import { getMegaMenuForms } from '../../utils/shopNavigation';

interface ShopMegaMenuProps {
  open: boolean;
  activeCategory: CategorySlug;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onClose: () => void;
  onSelectTarget: (category: CategorySlug, pieceId?: string | null) => void;
}

export function ShopMegaMenu({
  open,
  activeCategory,
  onMouseEnter,
  onMouseLeave,
  onClose,
  onSelectTarget,
}: ShopMegaMenuProps) {
  const [hoveredForm, setHoveredForm] = useState<CategorySlug>(activeCategory);

  useEffect(() => {
    setHoveredForm(activeCategory);
  }, [activeCategory, open]);

  if (!open) {
    return null;
  }

  const forms = getMegaMenuForms();

  const handleChoose = (category: CategorySlug) => {
    onClose();
    onSelectTarget(category, null);
  };

  return (
    <div
      id="prana-shop-mega-menu"
      data-testid="shop-mega-menu"
      role="region"
      aria-label="Shop by Form"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="hidden md:block absolute left-1/2 -translate-x-1/2 top-full z-50 w-[21.5rem] pt-2.5 prana-mega-reveal"
    >
      <div className="rounded-2xl border border-[#3B2654]/12 bg-white p-4 shadow-[0_24px_52px_-18px_rgba(40,25,58,0.22)]">
        <p className="px-2 text-[0.72rem] tracking-[0.14em] text-[#6C5B82]">
          Shop by Form
        </p>

        <ul
          className="mt-2.5 flex flex-col gap-1"
          onMouseLeave={() => setHoveredForm(activeCategory)}
        >
          {forms.map((form) => {
            const isHighlighted = hoveredForm === form.slug;
            return (
              <li key={form.slug}>
                <button
                  type="button"
                  data-testid={`mega-form-${form.slug}`}
                  onMouseEnter={() => setHoveredForm(form.slug)}
                  onFocus={() => setHoveredForm(form.slug)}
                  onClick={() => handleChoose(form.slug)}
                  className={`group flex w-full min-h-[48px] items-center justify-between rounded-xl px-3.5 py-2.5 text-left transition-colors duration-150 cursor-pointer ${
                    isHighlighted
                      ? 'bg-[#FAF9FC] text-[#28193A]'
                      : 'text-[#4A3960] hover:bg-[#FAF9FC] hover:text-[#28193A]'
                  }`}
                >
                  <span className="min-w-0">
                    <span className="block font-[family-name:var(--font-display)] text-[1.15rem] font-normal leading-tight text-[#28193A]">
                      {form.label}
                    </span>
                    <span className="mt-0.5 block truncate text-[0.74rem] text-[#6C5B82]">
                      {form.subtitle}
                    </span>
                  </span>
                  <span className="ml-3 flex items-center gap-1.5 shrink-0 text-[0.74rem] tabular-nums text-[#6C5B82]">
                    <span>{form.count}</span>
                    <ArrowRight
                      size={13}
                      strokeWidth={1.6}
                      className={`transition-transform duration-150 ${
                        isHighlighted
                          ? 'translate-x-0.5 text-[#3B2654]'
                          : 'opacity-50 group-hover:translate-x-0.5'
                      }`}
                    />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
