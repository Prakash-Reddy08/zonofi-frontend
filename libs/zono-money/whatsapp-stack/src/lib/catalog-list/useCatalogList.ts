import { useEffect, useState } from 'react';
import { CatalogListData } from '@zonofi/zono-money-store';

export const useCatalogList = (products: CatalogListData[]) => {
  const [quantityMap, setQuantityMap] = useState<Record<number, any>>({});

  useEffect(() => {
    let quantityMapData: Record<number, any> = {};
    products?.forEach((item) => {
      if (item?.productVariantId) {
        quantityMapData[item?.productVariantId] = item?.addedQty;
      }
    });
    setQuantityMap({ ...quantityMapData });
  }, [products]);

  return { quantityMap, setQuantityMap };
};
