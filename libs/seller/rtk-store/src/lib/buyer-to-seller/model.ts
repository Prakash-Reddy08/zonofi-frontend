export interface AllContactsData {
  id: string;
  phone?: string;
  customerDetails: {
    name: string;
    companyName: string;
    telephone?: string;
    customerCode?: string;
    email?: string;
    status?: string;
    isActive?: boolean;
    customerId?: string;
  };
}
export interface OrganizedContactsData {
  title: string;
  data: AllContactsData[];
}

export interface ValidateGstInRequest {
  gstNumber: string;
  sellerWorkspaceId: string;
  skipWorkspaceCheck?: boolean;
}

export interface ValidateGstInResponse {
  firm_name: string;
  address: UserAddress;
  valid_till: string;
  gstin_number: string;
}

export interface UserAddress {
  bnm: string;
  st: string;
  loc: string;
  bno: string;
  dst: string;
  lt: string;
  locality: string;
  pncd: string;
  landMark: string;
  stcd: string;
  geocodelvl: string;
  flno: string;
  lg: string;
}

export interface BuyerToSellerApiRequest {
  sellerWorkspaceId: string;
}

export interface BuyerToSellerApiResponse {}

export interface BulkCustomersUploadRequest {
  sellerWorkspaceId: string;
  customers: BulkCustomer[];
}

export interface BulkCustomer {
  phone: string;
  phone2?: string;
  somekey?: string;
  senderWorkspaceId: string;
  customerDetails: BulkCustomerDetailsData;
}

export interface BulkCustomerDetailsData {
  name: string;
  companyName: string;
  telephone?: string;
  email?: string;
  customerCode: string;
}

export interface BulkCustomersUploadResponse {
  customersCreated: number;
  customersUpdated: number;
  createdCustomers: any[];
  updatedCustomers: any[];
  statusCode: number;
  message: string;
  errorCount: number;
  errors: any[];
}

export interface GetProductsByBuyerRequest {
  sellerWorkspaceId: string;
  customerId: string;
  pageSize: number;
  pageNo: number;
}

export interface GetProductsByBuyerResponse {
  productVariants: ProductVariantData[];
  totalCount: number;
}

export interface ProductVariantData {
  createdAt: string;
  updatedAt: string;
  deletedAt: any;
  enabled: boolean;
  isDeleted: boolean;
  ZINS: boolean;
  sku: string;
  sortOrder: number;
  stockOnHand: number;
  channelId: number;
  stockAllocated: number;
  outOfStockThreshold: number;
  useGlobalOutOfStockThreshold: boolean;
  trackInventory: string;
  id: number;
  taxCategoryId: number;
  productId: number;
  product: ProductData;
  taxCategory: TaxCategoryData;
  translations: ProductVariantDataTranslation[];
  productVariantAttribute: ProductVariantAttributeData;
  productVariantPrices: ProductVariantPriceData[];
  price: number;
  assets?: Asset[];
}

export interface ProductData {
  createdAt?: string;
  updatedAt?: string;
  deletedAt?: any;
  parentSku: string;
  enabled: boolean;
  id: number;
  translations: ProductDataTranslation[];
}

export interface ProductDataTranslation {
  createdAt?: string;
  updatedAt?: string;
  languageCode: string;
  name: string;
  slug: string;
  description: string;
  id: number;
}

export interface TaxCategoryData {
  createdAt?: string;
  updatedAt?: string;
  name: string;
  code: string;
  isDefault: boolean;
  id: number;
}

export interface ProductVariantDataTranslation {
  createdAt?: string;
  updatedAt?: string;
  languageCode: string;
  name: string;
  shortName: string;
  shortDescription: string;
  baseId: number;
  id: number;
}

export interface ProductVariantAttributeData {
  id: string;
  createdDate?: string;
  updatedDate?: string;
  productVariantId: number;
  ean?: string;
  erpId?: string;
  vairantCode: any;
  erpUOM?: string;
  packingInfo: any;
  hsnCode?: string;
  upcCode?: string;
  baseUom?: string;
  warrentyInformation: string;
  condition: string;
  packSize: number;
  minOrderQty: number;
  maxOrderQty: number;
  quantity: number;
  qtyMultiplier: number;
  grossWeight?: number;
  netWeight?: number;
  volume?: number;
  MRP: number;
  PTR: number;
  caseSize?: any;
  minRemShelfLife: number;
  erpPriceUOM?: string;
  isSpecial?: any;
  mfgCode?: any;
  mfgName?: any;
  weightUOM?: any;
  volumeUOM?: any;
  launchDate?: any;
  manufacturingDate?: any;
  expiryDate?: any;
  bestBeforeOrAfter?: string;
  popularity: number;
  bestAfter?: string;
  salesOrg?: any;
}

export interface ProductVariantPriceData {
  createdAt?: string;
  updatedAt?: string;
  price: number;
  id: number;
  channelId?: number;
}

export interface ProductVariantStateData {
  name: string;
  shortName: string;
  shortDescription: string;
  sku: string;
  id: number;
  productId?: number;
  taxCategoryCodes: string;
  packSize: number;
  productVariantId?: number;
  minOrderQty: number;
  maxOrderQty: number;
  quantity: number;
  MRP: number;
  PTR: number;
  manufacturingDate: string;
  expiryDate: string;
  productVariantPrice: number;
  price: number;
  expiryBeforeAfter?: string;
  expiryPeriod: string;
  baseUnitOfMeasurement: string;
  quantityMultiplier: number;
  currentStock?: string;
  cfaInventory?: string;
  sales?: string;
  inventoryDays?: string;
  sortOrder?: string;
  shelfLife: string;
  conditions?: string;
  warrantyInformation: string;
  grossWeight: number;
  netWeight: number;
  volume: number;
  cfa?: string;
  upcCode: string;
  hsnCode: string;
  headDivisionCode?: string;
  divisionCode?: string;
  assets?: Asset[];
}

interface Asset {
  filename: string;
  redirectUrl: string;
  sequenceNo: number;
  subType: string;
}
