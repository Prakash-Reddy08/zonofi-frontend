import { ProductVariants } from '../products';
interface Translations {
  createdAt: string;
  updatedAt: string;
  languageCode: string;
  name: string;
  categoryCode: string;
  description: string;
  id: number;
}

export interface Children {
  categoryCode: string;
  children?: any[];
  id: number;
  name: string;
  parentId: number;
  description: string;
  productsCount: number;
}

interface Parent {
  createdAt: string;
  updatedAt: string;
  isRoot: boolean;
  position: number;
  isPrivate: boolean;
  filters: never[];
  inheritFilters: boolean;
  id: number;
  channelId: number;
}

export interface Categories {
  createdAt: string;
  updatedAt: string;
  isRoot: boolean;
  position: number;
  isPrivate: boolean;
  filters: never[];
  inheritFilters: boolean;
  id: number;
  channelId: number;
  featuredAsset: null;
  name: string;
  categoryCode: string;
  // translations: Translations[];
  parentId: number;
  description: string;
  children: Children[];
  productsCount: number;
}

export interface CategoriesResponse {
  individualCategories: Categories[];
  categories?: Children[];
  categoriesCount: number;
  pageNo: number;
  sortOrder: string;
}

export interface CategoriesRequest {
  workspaceId: string;
  sellerWorkspaceId: string;
  categoryCode?: string;
  toplevelOnly?: boolean;
  includeProductCount?: boolean;
  pageSize?: number;
  pageNo?: number;
  sortOrder?: string;
}

interface CategoryInputField {
  id: number;
  name: string;
  label: string;
  placeholder: string;
  disabled: boolean;
  errorType: string;
  required: boolean;
  onChange?: (val: string) => void;
}

export interface CreateCategoryDropDown {
  categoryName: CategoryInputField;
  code: CategoryInputField;
  description: CategoryInputField;
}

export type CreateCategoriesResponse = Categories;

export interface CreateCategoriesRequest {
  workspaceId: string;
  sellerWorkspaceId: string;
  languageCode: string;
  name: string;
  categoryCode: string;
  description: string;
  parentId?: number;
  customFields?: any;
}

export interface MapProductCategoryRequest {
  productVariantIds: number[];
  categoryCodes: string[];
  workspaceId: string;
  sellerWorkspaceId: string;
}

interface SuccessfulRecords {
  message: string;
  categoryCodes: string[];
  productVariantIds: number[];
  productVariantsResult: ProductVariants[];
}
interface FailedRecords {
  records: any[];
  categoryCodes: string[];
}

export interface MapProductCategoryResponse {
  successfulRecords: SuccessfulRecords;
  failedRecords: FailedRecords;
}

export interface UpdateCategoriesResponse {
  createdAt: string;
  updatedAt: string;
  isRoot: boolean;
  position: number;
  isPrivate: boolean;
  filters: never[];
  inheritFilters: boolean;
  id: number;
  channelId: number;
  featuredAsset: any;
  assets: any[];
}

interface Channel {
  token: string;
  createdAt: string;
  updatedAt: string;
  code: string;
  defaultLanguageCode: string;
  currencyCode: string;
  pricesIncludeTax: boolean;
  applyTax: boolean;
  id: number;
  customFields: {
    workspaceName: string;
  };
}

export interface UpdateCategoriesRequest {
  languageCode: string;
  name: string;
  categoryCode: string;
  description: string;
  categoryId: number;
  workspaceId: string;
  sellerWorkspaceId: string;
}

export interface assignCategoryToProductResponse {}
export interface assignCategoryToProductRequest {
  workspaceId: string;
  sellerWorkspaceId: string;
  productVariantIds: number[];
  categoryIds: number[];
}
export interface removeCategoryResponse {
  result: string;
}

export interface removeCategoryRequest {
  workspaceId: string;
  sellerWorkspaceId: string;
  categoryId: number;
}

export interface unmapCategoryFromProductResponse {
  message: string;
  productVariants: ProductVariants[];
}

export interface unmapCategoryFromProductRequest {
  workspaceId: string;
  sellerWorkspaceId: string;
  productVariantIds: number[];
  categoryIds: number[];
}
