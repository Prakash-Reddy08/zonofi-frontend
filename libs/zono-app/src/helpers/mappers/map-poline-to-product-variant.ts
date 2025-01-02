import { POLineData, ProductVariants } from '@zonofi/seller-rtk-store';
import { getQueryParam } from '../get-query-param';

export const mapPOLineToProductVariant = (
  data: POLineData[]
): ProductVariants[] => {
  return (
    data?.map((line) => {
      // Extract the filename from the URL
      const filename = getQueryParam(line?.assetUrl || '', 'fileName');
      return {
        price: line.unitPrice * 100,
        sku: line.product?.sku,
        id: line.product?.productVariantId,
        name: line.product?.name || line?.product?.description,
        productVariantId: line.product?.productVariantId,
        assets: line.assetUrl
          ? [
              {
                filename: filename || 'N/A',
                redirectUrl: line.assetUrl,
                sequenceNo: 1,
                subType: 'IMAGE',
              },
            ]
          : [],
        minOrderQty: line.product?.MOQ,
        // need to check
        promotions: line.promotions?.map((promotion) => ({
          id: promotion.id,
          name: promotion.name,
          promotionType: '',
          promotionCode: '',
          enabled: false,
          startsAt: '',
          endsAt: '',
          productVariantId: 0,
          discount: '',
          discountType: '',
          minQtyASC: 0,
          freeQtyASC: 0,
          promotion: '',
        })),
        quantity: line.quantity,
      };
    }) || []
  );
};
