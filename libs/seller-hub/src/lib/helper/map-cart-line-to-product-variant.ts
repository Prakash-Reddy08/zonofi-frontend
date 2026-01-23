import { POLineData, ProductVariant } from '@zonofi/zono-money-store';

export const mapCartLineToProductVariant = (
  line: POLineData
): ProductVariant => {
  return {
    facets: line?.facets ?? [],
    price: line?.unitPrice,
    sku: line?.product?.sku as string,
    id: line?.productVariantId,
    productId: line?.productVariantId,
    name: line?.product?.name ?? '',
    shortName: line?.product?.name ?? '',
    shortDescription: line?.product?.description ?? '',
    productVariantId: line?.productVariantId,
    baseUom: line?.product?.baseUOM ?? '',
    additionalUom: line?.product?.additionalUOM ?? '',
    additionalUOM: line?.product?.additionalUOM ?? '',
    packSize: line?.product?.packSize ?? 1,
    minOrderQty: line?.product?.MOQ ?? 1,
    promotions: line?.promotions,
    assets: [
      {
        filename: '',
        redirectUrl: line?.assetUrl,
        sequenceNo: 1,
        subType: '',
      },
    ],
    quantity: line?.quantity,
  } as any;
};
