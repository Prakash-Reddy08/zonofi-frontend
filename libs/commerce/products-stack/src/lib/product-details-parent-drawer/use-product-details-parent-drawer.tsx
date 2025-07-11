import {
  getWorkspaceId,
  useAppSelector,
  useGetProductsListMutation,
} from '@zonofi/seller-rtk-store';
import { isUndefined } from 'lodash';
import { useEffect, useMemo, useState } from 'react';

interface Props {
  productId: number;
}

interface ProductFacetDetails {
  facetName: string;
  facetCode: string;
  facetValues: {
    createdAt?: string;
    updatedAt?: string;
    code: string;
    id: number;
    productVariantsCount?: number;
    name: string;
    facetValue?: string;
    facetValueCode?: string;
    isActive: boolean;
  }[];
}

interface ProductFacetMap {
  [key: string]: ProductFacetDetails;
}

export const useProductDetailsParentDrawer = ({ productId }: Props) => {
  const workspaceId = useAppSelector(getWorkspaceId);

  const [facets, setFacets] = useState<ProductFacetMap>({});
  const [activeProductVariantId, setActiveProductVariantId] =
    useState<number>();

  const [getProductDetailsAPI, getProductDetailsAPIResponse] =
    useGetProductsListMutation();

  const activeVariant = useMemo(() => {
    return getProductDetailsAPIResponse?.data?.products?.[0]?.productVariants?.filter(
      (v) => v?.productVariantId === activeProductVariantId
    )?.[0];
  }, [activeProductVariantId]);

  const onSelectFacet = (facetCode: string, facetValue: string) => {
    console.log('facetCode, facetValue: ', facetCode, facetValue);
    console.log('updating selected facet ');
    setFacets((f) => {
      return {
        ...f,
        [facetCode]: {
          ...f?.[facetCode],
          facetValues: f?.[facetCode]?.facetValues?.map((i) => {
            if (i?.facetValue === facetValue) {
              return {
                ...i,
                isActive: !i?.isActive,
              };
            }

            return { ...i, isActive: false };
          }),
        },
      };
    });
  };

  useEffect(() => {
    if (getProductDetailsAPIResponse?.isSuccess) {
      let activeProduct =
        getProductDetailsAPIResponse?.data?.products?.[0]?.productVariants?.[0];

      if (!isUndefined(activeProductVariantId)) {
        activeProduct =
          getProductDetailsAPIResponse?.data?.products?.[0]?.productVariants?.filter(
            (i) => i?.productVariantId === activeProductVariantId
          )?.[0];
      }

      let tempFacets: ProductFacetMap = {};

      getProductDetailsAPIResponse?.data?.products?.[0]?.productVariants?.forEach(
        (variant) => {
          variant?.facets?.forEach((f) => {
            // Skip null/undefined facet values
            if (!f?.values?.[0]) return;

            let value = {
              ...f?.values?.[0],
              isActive: false,
            };

            let facetExistingInCurrentProduct = activeProduct?.facets?.filter(
              (i) => i?.facetCode === f?.facetCode
            )?.[0];

            if (
              facetExistingInCurrentProduct &&
              facetExistingInCurrentProduct?.values?.[0] === f?.values?.[0]
            ) {
              value = {
                ...f?.values?.[0],
                isActive: true,
              };
            }

            const existingFacet = tempFacets[f?.facetCode] || {
              facetCode: f?.facetCode,
              facetName: f?.name || '',
              facetValues: [],
            };

            // Avoid duplicates based on `facetValueCode`
            const alreadyExists = existingFacet.facetValues.some(
              (v) => v?.facetValueCode === value?.facetValueCode
            );

            if (!alreadyExists) {
              existingFacet.facetValues.push(value);
            }

            tempFacets = {
              ...tempFacets,
              [f?.facetCode]: existingFacet,
            };
          });
        }
      );

      setFacets(tempFacets);
    }
  }, [getProductDetailsAPIResponse]);

  useEffect(() => {
    if (Object.keys(facets)?.length) {
      type ActiveFacet = { facetCode: string; facetValueCode: string };

      const activeFacetFilters: ActiveFacet[] = [];

      Object.values(facets).forEach((facet) => {
        facet.facetValues.forEach((value: any) => {
          if (value?.isActive) {
            activeFacetFilters.push({
              facetCode: facet.facetCode,
              facetValueCode: value.facetValueCode,
            });
          }
        });
      });

      let allVariants =
        getProductDetailsAPIResponse?.data?.products?.[0]?.productVariants ||
        [];

      const filteredVariant = allVariants.filter((variant) => {
        if (!variant?.facets) return false;

        return activeFacetFilters.every((active) =>
          variant?.facets?.some(
            (vf) =>
              vf.facetCode === active.facetCode &&
              vf.values?.some(
                (v: any) => v.facetValueCode === active.facetValueCode
              )
          )
        );
      })?.[0];

      if (filteredVariant) {
        setActiveProductVariantId(filteredVariant?.productVariantId);
      }
    }
  }, [facets]);

  useEffect(() => {
    if (productId) {
      getProductDetailsAPI({
        workspaceId: workspaceId,
        params: {
          sellerWorkspaceId: workspaceId,
        },
        body: {
          groupByProduct: true,
          productIds: [productId],
        },
      });
    }
  }, [productId]);

  console.log('activeProductVariantId: ', activeProductVariantId);

  return {
    productDetails: getProductDetailsAPIResponse?.data?.products?.[0],
    isLoading: getProductDetailsAPIResponse?.isLoading,
    facets,
    setFacets,
    activeProductVariantId,
    setActiveProductVariantId,
    onSelectFacet,
    activeVariant,
  };
};
