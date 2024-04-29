import { EventType, Notification } from '@notifee/react-native';
import { OrderImportSourceEnum } from '../helpers';

export enum ChannelType {
  Channel = 'channel',
  Thread = 'thread',
}

export enum ThreadTypesEnum {
  Thread = 'TH',
  IssueThread = 'THT',
  SingleThread = 'THS',
  GroupThread = 'THG',
}

export enum BulkImportStatus {
  PROCESSING = 'PROCESSING',
  FAILED = 'FAILED',
  SUCCESSFUL = 'SUCCESSFUL',
}

export enum BulkImportEntityType {
  DIVISION_MASTER = 'DIVISION_MASTER',
  HEAD_DIVISION_MASTER = 'HEAD_DIVISION_MASTER',
  CFA_MASTER = 'CFA_MASTER',
  PRODUCT_MASTER = 'PRODUCT_MASTER',
  CUSTOMER_MASTER = 'CUSTOMER_MASTER',
}

export interface Miscellaneous {
  notificationData: {
    notification?: Notification;
    eventType?: EventType;
  };
  channelInfo: {
    id: string;
    type?: ChannelType;
  };
  sellerStoreData: {
    tokens: {
      token: string;
      refreshToken: string;
      role: string;
    };
  };
  appParams: AppParams;
  selectedChannelWorkspaceID: string;
  cartModalState?: boolean;
  extendedCartState?: boolean;
  retryPolicies: {
    [id: string]: {
      count: number;
      time: number;
    };
  };
  navigateFromChannel: string;
  headerVisible?: boolean;
  selectedCustomer?: string;
  version?: string;
  selectedCartTab: OrderImportSourceEnum;
  isZonoMoney: boolean;
  navigateFunctions: NavigateFunctions;
  runTour?: boolean;
  activeKeyboardHandler: any;
  bottomTabBarHeight: number;
  tabsCurrentIndex: {
    [screen: string]: number;
  };
  selectedPos: string[];
}

export interface AppParams {
  route: string;
  queryParams: string;
  cartCount?: number;
}

export interface BulkUploadRequest {
  entity: string;
  records: any;
  companyCode: string;
  fileName: string;
  workspaceId: string;
}

export interface BulkImportDataResponse {
  records: BulkImportDataRecord[];
  recordsCount: number;
}

export interface BulkImportDataRecord {
  id: string;
  name: string;
  description: string;
  parentSku: string;
  companyCode: string;
  CompanyName: string;
  productVariants: string;
  customFields: string;
  divisionCFACodes: string;
  collections: string;
  entityObj: string;
  createdAt: string;
  updatedAt: string;
  uploadBatchId: string;
  uploadBatchAttemptsId: string;
  messageId?: string;
  isMsgConsumed?: boolean;
  productVariants_facets: string;
  productVariants_name: string;
  productVariants_sku: string;
  productVariants_listPrice: number;
  productVariants_shortName: string;
  productVariants_shortDescription: string;
  productVariants_sortOrder: number;
  productVariants_taxCategoryCode: string;
  productVariants_erpId: string;
  productVariants_erpUOM: string;
  productVariants_ean: string;
  productVariants_enabled: any;
  productVariants_vairantCode: any;
  productVariants_upcCode: string;
  productVariants_hsnCode: string;
  productVariants_baseUom: string;
  productVariants_packSize: number;
  productVariants_minOrderQty: number;
  productVariants_maxOrderQty: number;
  productVariants_qtyMultiplier: number;
  productVariants_grossWeight: number;
  productVariants_netWeight: number;
  productVariants_weightUOM: any;
  productVariants_volume: number;
  productVariants_volumeUOM: any;
  productVariants_erpPriceUOM: string;
  productVariants_warrentyInformation: string;
  productVariants_condition: string;
  productVariants_MRP: number;
  productVariants_PTR: string;
  productVariants_caseSize: any;
  productVariants_isSpecial: any;
  productVariants_packingInfo: any;
  productVariants_ZINS: number;
  productVariants_mfgName: any;
  productVariants_mfgCode: any;
  productVariants_minRemShelfLife: number;
  productVariants_totShelfLife: any;
  mdmerror?: BulkImportDataMdmerror;
}

export interface BulkImportDataMdmerror {
  id: number;
  entity: string;
  entityCode: string;
  message: string;
  createdAt: string;
}

export interface NavigateFunctions {
  navigateToOrders: () => void;
  navigateToUploadOrderFromCreateOrderDropdown: () => void;
  navigateToManualOrderFromCreateOrderDropdown: () => void;
  navigateToCustomersManualOrder: () => void;
  navigateToCustomersUploadOrder: () => void;
  navigateToCreateManualReturn: () => void;
  navigateToCustomerCreateManualReturn: () => void;
  navigateToTrackPO: () => void;
  navigateToCreateUploadReturn: () => void;
  navigateToCustomerCreateUploadReturn: () => void;
  navigateToUploadCustomers: () => void;
  navigateToUploadProducts: () => void;
  navigateToUploadDivisions: () => void;
  navigateToUploadHeadDivisions: () => void;
  navigateToUploadSchemes: () => void;
  navigateToUploadCfa: () => void;
}

export type BulkImportResponse = BulkImport[];

export interface BulkImport {
  id: string;
  createdAt: string;
  totalRecords: number;
  processedRecords: number;
  failedRecords: number;
  successfulRecords: number;
  status: BulkImportStatus;
  entity: BulkImportEntityType;
  companyCode: string;
  fileName: string;
}
