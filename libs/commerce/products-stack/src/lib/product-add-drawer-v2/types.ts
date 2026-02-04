interface CFA {
  id: string;
  supplierName: string;
  minOrderQty: number;
  cfaCode: string;
}

export interface CompleteProductFormData {
  // Basic details
  title: string;
  description: string;
  price: string;
  sku: string;
  categories: string[];

  // Organize product
  hsn: string;
  upc: string;
  headDivision: { value: string; label: string };
  division: string;

  // Pricing and tax
  mrp: string;
  ptr: string;
  tax: { value: string; label: string };
  taxCategory: string;

  // Base unit and pack size
  uom: { value: string; label: string };
  packSize: string;
  boxQty: string;

  // Product attributes
  sortOrder: string;
  shelfLife: string;
  maxOrderQty: string;
  qtyMultiplier: string;
  expiryDate: string;
  expiryBeforeAfter: { value: string; label: string };
  period: { value: string; label: string };
  conditions: string;

  // Shipping and size
  grossWeight: string;
  netWeight: string;
  volume: string;

  // Base unit
  baseUom?: string;

  // CFA multiselect dropdown
  cfas?: CFA[];
  cfaMap?: Record<string, string>;
  parentSku?: string;
  facets: { name: string; value: string }[];

  additionalUOM?: string;
  weightUOM?: string;

  // Stock
  stockOnHand: string;
}
