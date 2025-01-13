import {
  OrderData,
  OrderStatusEnum,
  WEBROUTES,
} from '@zonofi/zono-money-helpers';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const useOrderDetailsList = (
  orderDetails: OrderData,
  isCart?: boolean
) => {
  const navigate = useNavigate();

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

  const openProductDetails = (productVariantId: number) => {
    if (
      ![
        OrderStatusEnum.ADDING_ITEMS,
        OrderStatusEnum.DRAFT,
        OrderStatusEnum.SUBMITTED_BY_CUSTOMER,
      ].includes(orderDetails?.status as any)
    ) {
      const orderId = orderDetails?.lines?.find(
        (i) => i?.productVariantId === productVariantId
      )?.orderId;
      navigate(
        `${WEBROUTES.PRODUCT_DETAILS}/${productVariantId}?source=order&orderId=${orderId}`
      );
    } else {
      navigate(
        `${WEBROUTES.PRODUCT_DETAILS}/${productVariantId}${
          isCart ? '?isCart=true' : ''
        }`
      );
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

  return {
    quantityMap,
    setQuantityMap,
    getModifiedImageUrl,
    openProductDetails,
  };
};
