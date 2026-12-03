import { useCallback, useEffect, useRef, useState } from 'react';
import type { CategorySlug } from './config/brandAssets';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { WhatsAppOrderDrawer } from './components/order/WhatsAppOrderDrawer';
import { OrderProvider } from './context/OrderContext';
import { initIntro } from './intro';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { CustomizePage } from './pages/CustomizePage';
import { HomePage } from './pages/HomePage';
import { ReviewsPage } from './pages/ReviewsPage';
import { ShopPage } from './pages/ShopPage';
import { RouterProvider, useRouter } from './router/RouterContext';
import {
  consumeInitialHighlightedPieceId,
  persistShopSelection,
  readInitialShopCategory,
} from './utils/shopNavigation';

function isPrepaintIntroActive(): boolean {
  if (typeof document === 'undefined') {
    return false;
  }
  return document.documentElement.classList.contains('intro-active');
}

function PranaShell() {
  const { currentPath, navigate } = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<CategorySlug>(
    () => readInitialShopCategory(),
  );
  const [highlightedPieceId, setHighlightedPieceId] = useState<string | null>(
    () => consumeInitialHighlightedPieceId(),
  );

  const scrollRafRef = useRef<number | null>(null);
  const scrollFallbackTimerRef = useRef<number | null>(null);

  const cancelPendingScroll = useCallback(() => {
    if (scrollRafRef.current !== null) {
      window.cancelAnimationFrame(scrollRafRef.current);
      scrollRafRef.current = null;
    }
    if (scrollFallbackTimerRef.current !== null) {
      window.clearTimeout(scrollFallbackTimerRef.current);
      scrollFallbackTimerRef.current = null;
    }
  }, []);

  const scrollToPageTop = useCallback(() => {
    cancelPendingScroll();

    scrollRafRef.current = window.requestAnimationFrame(() => {
      scrollRafRef.current = null;

      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
      if (
        document.scrollingElement &&
        document.scrollingElement !== document.documentElement
      ) {
        document.scrollingElement.scrollTo({
          top: 0,
          left: 0,
          behavior: 'smooth',
        });
      }

      scrollFallbackTimerRef.current = window.setTimeout(() => {
        scrollFallbackTimerRef.current = null;
        const currentY =
          window.scrollY ||
          window.pageYOffset ||
          document.documentElement.scrollTop ||
          document.body.scrollTop ||
          0;
        if (currentY > 2) {
          window.scrollTo({
            top: 0,
            left: 0,
            behavior: 'instant' as ScrollBehavior,
          });
          document.documentElement.scrollTop = 0;
          document.body.scrollTop = 0;
          if (document.scrollingElement) {
            document.scrollingElement.scrollTop = 0;
          }
        }
      }, 650);
    });
  }, [cancelPendingScroll]);

  useEffect(() => {
    return () => {
      cancelPendingScroll();
    };
  }, [cancelPendingScroll]);

  const handleSelectCategory = useCallback(
    (category: CategorySlug) => {
      setSelectedCategory(category);
      setHighlightedPieceId(null);
      persistShopSelection(category, null);
      if (currentPath === '/shop') {
        scrollToPageTop();
      }
    },
    [currentPath, scrollToPageTop],
  );

  const handleSelectShopTarget = useCallback(
    (category: CategorySlug, pieceId: string | null = null) => {
      setSelectedCategory(category);
      setHighlightedPieceId(pieceId);
      persistShopSelection(category, pieceId);
      if (currentPath !== '/shop') {
        navigate('/shop');
      } else if (!pieceId) {
        scrollToPageTop();
      }
    },
    [currentPath, navigate, scrollToPageTop],
  );

  useEffect(() => {
    if (currentPath === '/shop' && !highlightedPieceId) {
      scrollToPageTop();
    }
  }, [currentPath, highlightedPieceId, scrollToPageTop]);

  useEffect(() => {
    if (!highlightedPieceId) {
      return;
    }
    const timer = window.setTimeout(() => {
      setHighlightedPieceId(null);
    }, 4500);
    return () => window.clearTimeout(timer);
  }, [highlightedPieceId]);

  const [logoLanded, setLogoLanded] = useState<boolean>(
    () => !isPrepaintIntroActive(),
  );
  const [wordmarkRevealed, setWordmarkRevealed] = useState<boolean>(
    () => !isPrepaintIntroActive(),
  );

  const navbarLogoRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleRevealing = () => {
      setWordmarkRevealed(true);
    };

    const handleArriving = () => {
      setWordmarkRevealed(true);
      setLogoLanded(true);
    };

    const handleComplete = () => {
      setWordmarkRevealed(true);
      setLogoLanded(true);
    };

    window.addEventListener('prana:intro-revealing', handleRevealing);
    window.addEventListener('prana:intro-arriving', handleArriving);
    window.addEventListener('prana:intro-complete', handleComplete);

    const cleanupIntro = initIntro(navbarLogoRef.current);

    return () => {
      window.removeEventListener('prana:intro-revealing', handleRevealing);
      window.removeEventListener('prana:intro-arriving', handleArriving);
      window.removeEventListener('prana:intro-complete', handleComplete);
      cleanupIntro();
    };
  }, []);

  const renderPage = () => {
    switch (currentPath) {
      case '/shop':
        return (
          <ShopPage
            selectedCategory={selectedCategory}
            onSelectCategory={handleSelectCategory}
            highlightedPieceId={highlightedPieceId}
          />
        );
      case '/customize':
        return <CustomizePage />;
      case '/about':
        return <AboutPage />;
      case '/reviews':
        return <ReviewsPage />;
      case '/contact':
        return <ContactPage />;
      case '/':
      default:
        return <HomePage onSelectCategory={handleSelectCategory} />;
    }
  };

  return (
    <div className="prana-atmosphere relative min-h-screen flex flex-col">
      <Navbar
        navbarLogoRef={navbarLogoRef}
        logoLanded={logoLanded}
        visible={wordmarkRevealed}
        selectedCategory={selectedCategory}
        onSelectShopTarget={handleSelectShopTarget}
      />

      <main className="flex-1">{renderPage()}</main>

      <Footer onSelectCategory={handleSelectCategory} />

      <WhatsAppOrderDrawer />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <OrderProvider>
        <PranaShell />
      </OrderProvider>
    </RouterProvider>
  );
}
