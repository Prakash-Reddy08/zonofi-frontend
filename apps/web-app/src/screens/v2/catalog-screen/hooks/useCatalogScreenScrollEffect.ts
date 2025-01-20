// import { useEffect, CSSProperties } from 'react';
// import { useCatalogScreen } from './useCatalogScreen';

// export const useCatalogScreenScrollEffect = () => {
//   const { useScroll, showSearch } = useCatalogScreen();

//   const { showCategory, headerRef, handleScroll, headerHeight } = useScroll();

//   // const mainStyle: CSSProperties = {
//   //   paddingTop: `${
//   //     !showSearch ? headerHeight + (showCategory ? 48 : 0) : 48
//   //   }px`,
//   // };

//   useEffect(() => {
//     window.addEventListener('scroll', handleScroll, { passive: true });
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, [handleScroll]);

//   return {
//     showCategory,
//     handleScroll,
//     headerHeight,
//     headerRef,
//     // mainStyle,
//     showSearch,
//   };
// };

import { useState, useCallback, useEffect } from 'react';

export const useScroll = () => {
  const [lastScrollY, setLastScrollY] = useState(0);
  const [showCategory, setShowCategory] = useState(true);

  const handleScroll = useCallback(() => {
    const currentScrollY = window.scrollY;
    setShowCategory(currentScrollY < lastScrollY);
    setLastScrollY(currentScrollY);
  }, [lastScrollY]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return {
    showCategory
  };
};

// import { useState, useEffect, useRef } from 'react';

// export function useScroll() {
//   const [isHidden, setIsHidden] = useState(false);
//   const [lastScrollPosition, setLastScrollPosition] = useState(0);
//   const categoryRef = useRef<HTMLDivElement | null>(null);

//   useEffect(() => {
//     const handleScroll = () => {
//       const currentScrollPosition = window.scrollY;

//       if (currentScrollPosition > lastScrollPosition) {
//         // Scrolling Down → Show Category Bar
//         setIsHidden(false);
//       } else if (currentScrollPosition < lastScrollPosition) {
//         // Scrolling Up → Hide Category Bar
//         setIsHidden(true);
//       }

//       setLastScrollPosition(currentScrollPosition);
//     };

//     window.addEventListener('scroll', handleScroll, { passive: true });
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, [lastScrollPosition]);

//   return { isHidden, categoryRef };
// }
