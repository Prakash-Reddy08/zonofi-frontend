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

export interface ProductFacetMap {
  [key: string]: ProductFacetDetails;
}
