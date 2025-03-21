import {
    MatchedProduct,
    ProductVariants
} from '@zonofi/seller-rtk-store';
import { getQueryParam } from '../get-query-param';

export const mapMatchProductToProductVariant = (
  data: MatchedProduct
): ProductVariants => {
  const filename = getQueryParam(data?.imageUrl || '', 'fileName');

  return {
    price: data.price,
    sku: '',
    id: data.variantId,
    name: data.title,
    productVariantId: data.variantId,
    assets: data?.imageUrl
      ? [
          {
            filename: filename || 'N/A',
            redirectUrl: data.imageUrl,
            sequenceNo: 1,
            subType: 'IMAGE',
          },
        ]
      : [],
    minOrderQty: data.moq,
  };
};
