export type PriceListResponse = PriceListItem[];

export interface PriceListItem {
  code: string;
  name: string;
  createdOn: string;
  Type: string;
  Criteria: string;
  status: string;
  noOfProducts: number;
  filterBy: FilterBy;
}

export interface FilterBy {
  cfa: Cfa[];
  customers: Customer[];
}

interface Cfa {
  id: string;
  cfaName: string;
}

interface Customer {
  id: string;
  name?: string;
}

export interface PriceListRequest {
  sellerWorkspaceId: string;
  workspaceId?: string;
  cfaIds?: string[];
  customerIds?: string[];
  criteria?: string[];
}

export interface FormRequest {
  name: string;
  code: string;
  type: string;
  criteria: string;
  priceListItems: PriceListItem[];
  priceConditions: PriceCondition[];
}

export interface PriceListItem {
  productVariantId: number;
  pts: number;
  ptr: number;
}

export interface PriceCondition {
  cfaId: string;
  customerId: string;
  startDate: string;
  endDate: string;
}

export interface PriceListFilterRequest {
  sellerWorkspaceId: string;
  workspaceId: string;
}

export interface PriceListFilterResponse {
  criteria: CriteriaEnum[];
  customers: Customer[];
  cfa: CfaItem[];
}

interface CfaItem {
  id: string;
  isDeault: boolean;
  cfaDivisionCode: string;
  cfaCode: string;
  state: string;
  name: string;
  divisions: Division[];
}

interface Division {
  id: string;
  isDefault: boolean;
  code: string;
  name: string;
  headDivisionId: string;
  headDivisionCode: string;
  headDivisionName: string;
}

export enum CriteriaEnum {
  CFA_CUSTOMER = 'CFA-customer',
  CFA = 'CFA',
  CUSTOMER = 'customer',
}
