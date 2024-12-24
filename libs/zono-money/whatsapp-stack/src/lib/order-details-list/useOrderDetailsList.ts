import { OrderData } from '@zonofi/zono-money-helpers';
import { useEffect, useState } from 'react';

export const useOrderDetailsList = (orderDetails: OrderData) => {
  const [quantityMap, setQuantityMap] = useState<Record<number | string, any>>(
    {}
  );

  const getModifiedImageUrl = (url: string) => {
    try {
      const urlObj = new URL(url);
      urlObj.searchParams.set('width', '1024');
      urlObj.searchParams.set('height', '1024');
      return urlObj.toString();
    } catch {
      return url;
    }
  };

  useEffect(() => {
    let quantityMapData: any = {};
    orderDetails?.lines?.forEach((item) => {
      if (item?.poFileLineId) {
        quantityMapData[item?.poFileLineId] = item?.quantity;
      } else {
        //@ts-ignore
        quantityMapData[item?.orderLineId] = item?.quantity;
      }
    });
    setQuantityMap({ ...quantityMapData });
  }, [orderDetails]);

  return { quantityMap, setQuantityMap, getModifiedImageUrl };
};
