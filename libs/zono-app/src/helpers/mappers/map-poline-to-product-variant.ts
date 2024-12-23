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
        price: line.unitPrice,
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
        promotions: [],
        quantity: line.quantity,
      };
    }) || []
  );
};
