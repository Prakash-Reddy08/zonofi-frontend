// lazy-loader.ts
import { lazy } from 'react';

/**
 * Dynamically imports a component from the seller-hub lib.
 * Example:
 *   const ProductCard = loadLazyComponent('product/product-card/product-card');
 */
export const loadLazyComponent = (path: string) => {
  return lazy(() => import(/* @vite-ignore */ `./${path}.tsx`));
};
