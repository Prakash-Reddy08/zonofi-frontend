import { OrderProduct, ProductVariant } from '@zonofi/zono-money-store';

export const mapProductVariantToOrderProduct = (
  data: ProductVariant
): OrderProduct => {
  return {
    MOQ: data?.minOrderQty ?? 1,
    id: data?.id,
    sku: data?.sku ?? '',
    translations: [{ name: data?.name ?? '' }],
    packSize: data?.packSize ?? 1,
    productVariantId: data?.productVariantId ?? data?.id,
    assetUrl: data?.assets?.[0]?.redirectUrl ?? '',
    additionalUOM: data?.additionalUOM ?? data?.additionalUom ?? '',
    baseUOM: data?.baseUom ?? '',
    facetValues:
      data?.facets?.flatMap((facet) =>
        (facet?.values ?? []).map((value) => ({
          id: value.id,
          code: value.facetValueCode ?? '',
          name: value.facetValue ?? '',
          facet: {
            id: facet.id,
            code: facet.facetCode ?? '',
            name: facet.name,
          },
        }))
      ) ?? [],
  };
};
