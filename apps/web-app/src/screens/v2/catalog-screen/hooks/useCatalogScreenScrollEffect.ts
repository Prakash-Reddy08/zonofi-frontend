import { useEffect, CSSProperties } from 'react';
import { useCatalogScreen } from './useCatalogScreen';

export const useCatalogScreenScrollEffect = () => {
  const { useScroll, showSearch } = useCatalogScreen();

  const { showCategory, headerRef, handleScroll, headerHeight } = useScroll();

  const mainStyle: CSSProperties = {
    paddingTop: `${
      !showSearch ? headerHeight + (showCategory ? 48 : 0) : 48
    }px`,
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return {
    showCategory,
    handleScroll,
    headerHeight,
    headerRef,
    mainStyle,
    showSearch,
  };
};
