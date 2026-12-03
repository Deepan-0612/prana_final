import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type RefObject,
} from 'react';
import { ChevronDown, Menu, ShoppingBag, X } from 'lucide-react';
import { PRANA_BRAND_ASSETS, type CategorySlug } from '../../config/brandAssets';
import { useOrder } from '../../context/OrderContext';
import { PRIMARY_NAV_ITEMS, type NavItemConfig } from '../../router/routes';
import { useRouter } from '../../router/RouterContext';
import { getMegaMenuForms } from '../../utils/shopNavigation';
import { PranaLogoSlot } from '../ui/PranaLogoSlot';
import { ShopMegaMenu } from './ShopMegaMenu';

interface NavbarProps {
  navbarLogoRef: RefObject<HTMLDivElement | null>;
  /** True once the entrance animation has handed off the logo to the navbar */
  logoLanded: boolean;
  /** True as the homepage and navbar begin revealing */
  visible: boolean;
  selectedCategory: CategorySlug;
  onSelectShopTarget: (category: CategorySlug, pieceId?: string | null) => void;
}

export function Navbar({
  navbarLogoRef,
  logoLanded,
  visible,
  selectedCategory,
  onSelectShopTarget,
}: NavbarProps) {
  const { currentPath, navigate } = useRouter();
  const { totalItems, openDrawer } = useOrder();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileShopExpanded, setMobileShopExpanded] = useState(false);
  const [shopMenuOpen, setShopMenuOpen] = useState(false);

  const headerRef = useRef<HTMLElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openShopMenu = () => {
    clearCloseTimer();
    setShopMenuOpen(true);
  };

  const scheduleCloseShopMenu = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setShopMenuOpen(false);
    }, 150);
  };

  const closeShopMenuNow = () => {
    clearCloseTimer();
    setShopMenuOpen(false);
  };

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen && !shopMenuOpen) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        setShopMenuOpen(false);
      }
    };
    const handlePointerDown = (event: PointerEvent) => {
      if (
        shopMenuOpen &&
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setShopMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('pointerdown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [mobileMenuOpen, shopMenuOpen]);

  const markInternalHomeNavigation = () => {
    try {
      window.sessionStorage.setItem('prana_skip_next_intro', '1');
    } catch {
      // Ignore storage restriction cleanly
    }
  };

  const handleNavClick = (
    event: MouseEvent<HTMLAnchorElement>,
    item: NavItemConfig,
  ) => {
    setMobileMenuOpen(false);
    closeShopMenuNow();
    if (item.targetPath === currentPath) {
      event.preventDefault();
      navigate(item.targetPath, { scrollTargetId: item.scrollTargetId ?? null });
      return;
    }
    if (item.targetPath === '/') {
      markInternalHomeNavigation();
    }
  };

  const handleBrandClick = (event: MouseEvent<HTMLAnchorElement>) => {
    setMobileMenuOpen(false);
    closeShopMenuNow();
    if (currentPath === '/') {
      event.preventDefault();
      navigate('/', { scrollTargetId: null });
      return;
    }
    markInternalHomeNavigation();
  };

  const isItemActive = (item: NavItemConfig): boolean => {
    return currentPath === item.targetPath;
  };

  const megaForms = getMegaMenuForms();

  return (
    <header
      ref={headerRef}
      data-testid="prana-navbar"
      className="sticky top-0 z-40 w-full prana-glass-nav"
    >
      <div className="mx-auto flex h-[64px] md:h-[76px] max-w-[76rem] items-center justify-between gap-3 sm:gap-6 lg:gap-8 px-4 sm:px-8 lg:px-12">
        {/* Top-left Brand Zone — exact landing destination for #introMark */}
        <a
          href="index.html"
          onClick={handleBrandClick}
          aria-label="PRANA Home"
          className="inline-flex min-h-[44px] items-center gap-2 md:gap-3 whitespace-nowrap shrink-0 group"
        >
          <PranaLogoSlot
            ref={navbarLogoRef}
            heightClassName="h-[28px] md:h-[34px]"
            hiddenForHandoff={!logoLanded}
          />
          <img
            src={PRANA_BRAND_ASSETS.wordmarkSrc}
            alt={PRANA_BRAND_ASSETS.wordmarkAlt}
            draggable={false}
            referrerPolicy="no-referrer"
            className="h-[19px] md:h-[24px] w-auto object-contain select-none"
            style={{
              opacity: visible ? 1 : 0,
              transition: 'opacity 900ms cubic-bezier(0.22, 1, 0.36, 1) 1500ms',
            }}
          />
        </a>

        {/* Spacious Tablet & Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center md:gap-5 lg:gap-9"
        >
          {PRIMARY_NAV_ITEMS.map((item) => {
            const active = isItemActive(item);

            if (item.id === 'shop') {
              return (
                <div
                  key={item.id}
                  onMouseEnter={openShopMenu}
                  onMouseLeave={scheduleCloseShopMenu}
                  className="relative inline-flex items-center gap-0.5 shrink-0"
                >
                  <a
                    href={item.href}
                    data-testid="nav-shop-link"
                    onMouseEnter={openShopMenu}
                    onClick={(event) => handleNavClick(event, item)}
                    onKeyDown={(event) => {
                      if (event.key === 'ArrowDown') {
                        event.preventDefault();
                        openShopMenu();
                      }
                    }}
                    aria-current={active ? 'page' : undefined}
                    className="prana-nav-link min-h-[44px] text-[0.84rem] lg:text-[0.875rem] font-normal tracking-[0.05em] lg:tracking-[0.06em] whitespace-nowrap shrink-0"
                  >
                    {item.label}
                  </a>
                  <button
                    type="button"
                    data-testid="nav-shop-menu-toggle"
                    aria-label="Toggle Shop collection menu"
                    aria-expanded={shopMenuOpen}
                    aria-controls="prana-shop-mega-menu"
                    onMouseEnter={openShopMenu}
                    onClick={() =>
                      setShopMenuOpen((prev) => {
                        clearCloseTimer();
                        return !prev;
                      })
                    }
                    className="inline-flex h-[32px] w-[22px] items-center justify-center rounded-md text-[#6C5B82] transition-colors hover:text-[#28193A] cursor-pointer"
                  >
                    <ChevronDown
                      size={13}
                      strokeWidth={1.7}
                      className={`transition-transform duration-200 ${
                        shopMenuOpen ? 'rotate-180 text-[#3B2654]' : ''
                      }`}
                    />
                  </button>

                  <ShopMegaMenu
                    open={shopMenuOpen}
                    activeCategory={selectedCategory}
                    onMouseEnter={openShopMenu}
                    onMouseLeave={scheduleCloseShopMenu}
                    onClose={closeShopMenuNow}
                    onSelectTarget={onSelectShopTarget}
                  />
                </div>
              );
            }

            return (
              <a
                key={item.id}
                href={item.href}
                onMouseEnter={closeShopMenuNow}
                onClick={(event) => handleNavClick(event, item)}
                aria-current={active ? 'page' : undefined}
                className="prana-nav-link min-h-[44px] text-[0.84rem] lg:text-[0.875rem] font-normal tracking-[0.05em] lg:tracking-[0.06em] whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Action Zone: Order Bag + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              closeShopMenuNow();
              openDrawer();
            }}
            data-testid="navbar-order-button"
            aria-label={
              totalItems > 0
                ? `Open order bag with ${totalItems} pieces`
                : 'Open order bag'
            }
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-3.5 sm:px-4 text-[0.82rem] tracking-[0.05em] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 ${
              totalItems > 0
                ? 'border-[#3B2654] bg-[#3B2654] text-[#FAF8FE] hover:bg-[#29183D]'
                : 'border-[#3B2654]/16 bg-white text-[#28193A] hover:bg-[#FAF9FC]'
            }`}
          >
            <ShoppingBag size={15} strokeWidth={1.6} />
            <span>Order</span>
            {totalItems > 0 && (
              <span
                data-testid="navbar-order-count"
                className="tabular-nums text-[0.78rem] opacity-90"
              >
                ({totalItems})
              </span>
            )}
          </button>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="prana-mobile-menu"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#3B2654]/14 bg-white text-[#28193A] transition-colors duration-200 hover:bg-[#FAF9FC] cursor-pointer"
          >
            {mobileMenuOpen ? <X size={20} strokeWidth={1.6} /> : <Menu size={20} strokeWidth={1.6} />}
          </button>
        </div>
      </div>

      {/* Mobile Frosted-Glass Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="prana-mobile-menu"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#3B2654]/10 bg-white/98 backdrop-blur-2xl px-4 sm:px-6 py-5 shadow-[0_24px_48px_-20px_rgba(40,25,58,0.16)]"
        >
          <ul className="flex flex-col gap-1.5">
            {PRIMARY_NAV_ITEMS.map((item) => {
              const active = isItemActive(item);

              if (item.id === 'shop') {
                return (
                  <li key={item.id}>
                    <div className="flex items-center gap-1">
                      <a
                        href={item.href}
                        onClick={(event) => handleNavClick(event, item)}
                        aria-current={active ? 'page' : undefined}
                        className={`flex flex-1 min-h-[46px] items-center justify-between rounded-xl px-4 text-[0.96rem] tracking-[0.06em] transition-colors ${
                          active
                            ? 'bg-[#3B2654]/[0.06] text-[#28193A] font-medium'
                            : 'text-[#4A3960] hover:bg-[#3B2654]/[0.04] hover:text-[#28193A]'
                        }`}
                      >
                        <span>{item.label}</span>
                      </a>
                      <button
                        type="button"
                        data-testid="mobile-shop-expand"
                        aria-expanded={mobileShopExpanded}
                        aria-label="Browse Shop categories"
                        onClick={() => setMobileShopExpanded((prev) => !prev)}
                        className="inline-flex min-h-[46px] min-w-[46px] items-center justify-center rounded-xl text-[#4A3960] hover:bg-[#3B2654]/[0.04] cursor-pointer"
                      >
                        <ChevronDown
                          size={18}
                          strokeWidth={1.6}
                          className={`transition-transform duration-200 ${
                            mobileShopExpanded ? 'rotate-180 text-[#3B2654]' : ''
                          }`}
                        />
                      </button>
                    </div>

                    {mobileShopExpanded && (
                      <ul
                        data-testid="mobile-shop-categories"
                        className="mt-1 ml-4 border-l border-[#3B2654]/14 pl-3 flex flex-col gap-1"
                      >
                        {megaForms.map((form) => (
                          <li key={form.slug}>
                            <button
                              type="button"
                              onClick={() => {
                                setMobileMenuOpen(false);
                                setMobileShopExpanded(false);
                                onSelectShopTarget(form.slug);
                              }}
                              className="flex w-full min-h-[44px] items-center justify-between rounded-lg px-3 text-[0.88rem] text-[#4A3960] hover:bg-[#3B2654]/[0.04] hover:text-[#28193A] cursor-pointer"
                            >
                              <span>{form.label}</span>
                              <span className="text-[0.76rem] tabular-nums text-[#6C5B82]">
                                {form.count}
                              </span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              }

              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(event) => handleNavClick(event, item)}
                    aria-current={active ? 'page' : undefined}
                    className={`flex min-h-[46px] items-center justify-between rounded-xl px-4 text-[0.96rem] tracking-[0.06em] transition-colors ${
                      active
                        ? 'bg-[#3B2654]/[0.06] text-[#28193A] font-medium'
                        : 'text-[#4A3960] hover:bg-[#3B2654]/[0.04] hover:text-[#28193A]'
                    }`}
                  >
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
