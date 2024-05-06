export interface FilterCustomers {
  companyName: string;
  id: string;
}
export interface Routes {
  customerGroupName: string;
  customerGroupId: string;
}

export interface ProductsFacets {
  id: number;
  name: string;
  facetCode: string;
  createdAt: string;
  updatedAt: string;
  values: FacetValues[];
}
interface FacetValues {
  id: number;
  facetValue: string;
  facetValueCode: string;
  createdAt: string;
  updatedAt: string;
  parentId?: number;
}

export interface ProductsDivisions {
  id: string;
  name: string;
  code: string;
  workspaceId: string;
  isDefault: boolean;
  createdDate: string;
  updatedDate: string;
}

export interface MemberRole {
  id: string;
  createdDate: string;
  updatedDate: string;
  title: string;
  slug: string;
  isActive: boolean;
  description: null;
  code: string;
}

export interface customerFilterRequest {
  workspaceId: string;
  dispatchFilter?: boolean;
  eitherOr?: boolean;
}

export interface FilterState {
  id: string;
  name: string;
  stateCode: null | string;
  isoCode: null | string;
  gstStatecode: string;
  createdDate?: string | null;
  updatedDate?: string;
}

export interface Collection {
  items: TranslationItem[];
  totalItems: number;
}

export interface TranslationItem {
  createdAt: string;
  updatedAt: string;
  isRoot: boolean;
  position: number;
  isPrivate: boolean;
  filters: Filter[];
  inheritFilters?: boolean;
  id: number;
  channels: ChannelData[];
  translations: TranslationData[];
  featuredAsset?: FeaturedAsset;
  parent?: Parent;
  languageCode?: string;
  name?: string;
  slug?: string;
  description?: string;
}

export interface Filter {
  code: string;
  args: Arg[];
}

export interface Arg {
  name: string;
  value: string;
}

export interface ChannelData {
  token: string;
  createdAt: string;
  updatedAt: string;
  code: string;
  defaultLanguageCode: string;
  currencyCode: string;
  pricesIncludeTax: boolean;
  applyTax: boolean;
  id: number;
  customFields: CustomFieldsData;
}

export interface CustomFieldsData {
  workspaceName: string;
}

export interface TranslationData {
  createdAt: string;
  updatedAt: string;
  languageCode: string;
  name: string;
  slug: string;
  description: string;
  id: number;
}

export interface FeaturedAsset {
  createdAt: string;
  updatedAt: string;
  name: string;
  type: string;
  mimeType: string;
  width: number;
  height: number;
  fileSize: number;
  source: string;
  preview: string;
  focalPoint: any;
  id: number;
}

export interface Parent {
  createdAt: string;
  updatedAt: string;
  isRoot: boolean;
  position: number;
  isPrivate: boolean;
  filters: any[];
  inheritFilters: any;
  id: number;
  translations: TranslationsData[];
  languageCode: string;
  name: string;
  slug: string;
  description: string;
}

export interface TranslationsData {
  createdAt: string;
  updatedAt: string;
  languageCode: string;
  name: string;
  slug: string;
  description: string;
  id: number;
}

export interface TranslationsResponseData {
  createdAt: string;
  updatedAt: string;
  languageCode: string;
  name: string;
  slug: string;
  description: string;
  id: number;
  parentId: number;
}
