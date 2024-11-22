import { CategoryFilterItem } from '@zonofi/seller-rtk-store';

export interface Product {
  sku: string;
  name: string;
  packSize: string;
  taxCategory: string;
  price: string;
  tags: string[];
  description: string;
  hsnCode: string;
  baseUom: string;
  packSizeValue: string;
  boxQuantity: string;
  isFreeProduct?: boolean;
  redirectUrl?: string;
  categories?: CategoryFilterItem[];
}
