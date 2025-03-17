export enum Hierarchy {
  WORKSPACE = 'Workspace',
  DIVISION = 'Division',
  CUSTOMER_GROUPS = 'CustomerGroup',
  CUSTOMER = 'Customer',
}

export enum ConfigModule {
  CATALOGUE = 'Catalogue',
  PROMOTIONS = 'Promotions',
  ORDER = 'Order',
  INVOICE = 'Invoice',
  CUSTOMER = 'Customer',
  TAX = 'Tax',
  MFA = 'Mfa',
  CREDIT_LIMIT = 'Credit Limit',
  WBA = 'WBA',
  PRICING = 'Pricing',
  FIELD_AUTOMATION = 'Field Automation',
}

export interface ConfigSummaryRequest {
  workspaceId: string;
  hierarchy?: Hierarchy;
  entityIds?: string[];
}
export interface ConfigSummaryResponse {
  workspaceId: string;
  noOfSettings: string;
  noOfModule: string;
  lastUpdatedAt: string;
  divisionId?: string;
  customerGroupId?: string;
  customerId?: string;
  teamMemberId?: string;
}
export type ConfigSummary = ConfigSummaryResponse;
export interface ConfigDetailsRequest {
  workspaceId: string;
  divisionId?: string;
  customerGroupId?: string;
  customerId?: string;
  teamMemberId?: string;
  module: ConfigModule;
  rollback: boolean;
}

export enum CreditLimitStrategy {
  DIVISON_CREDIT_LIMIT = 'Division credit limit',
  OVER_ALL_CREDIT_LIMIT = 'Over all credit limit',
  NONE = 'None',
}

export enum OrderSplitBy {
  cfaDivision = 'cfa-division',
  cfa = 'cfa',
  cfaHeaderDivision = 'cfa-header-division',
}

export interface Config {
  pricingStrategy?: string;
  cfaApprovalRequired?: boolean;
  orderCutOffTime?: number;
  MOQ_delta?: number;
  priceCalculationStrategy?: string;
  distributorMargin?: number;
  MFA_workspace?: boolean;
  displayCreditLimitOnCheckout?: boolean;
  displayCreditLimitStrategy?: CreditLimitStrategy;
  displayCreditLimitOnApproval?: boolean;
  orderSplitBy?: OrderSplitBy;
  catalogueView?: CatalogueView;
  enableGeoTagging?: boolean;
  geoFencingRadius?: number;
  enableTripStockEntry?: boolean;
  disableRetailingWithoutCheckIn?: boolean;
}

export interface ConfigDetailsResponse {
  id: string;
  createdDate: string;
  updatedDate: string;
  config: Config;
  workspaceId: string;
  divisionId: string | null;
  customerGroupId: string | null;
  customerId: string | null;
  teamMemberId: string | null;
  module: ConfigModule;
}

export type CreateConfigSettingsResponse = ConfigDetailsResponse;
export interface CreateConfigSettingsRequest {
  config: Config;
  module: ConfigModule;
  hierarchy: Hierarchy;
  workspaceId: string;
  divisionId?: string;
  customerGroupId?: string;
  customerId?: string;
  teamMemberId?: string;
}

export interface ConfigSchemaRequest {
  module?: ConfigModule;
  workspaceId: string;
}

export interface ConfigSetting {
  description: string;
  type: string;
  inputType: string;
  options: number[] | string[];
  hierarchy: string[];
  required: boolean;
  settingName?: string;
  default?: string;
}

export interface ConfigSchema {
  cfaApprovalRequired?: ConfigSetting;
  orderCutOffTime?: ConfigSetting;
  MOQ_delta?: ConfigSetting;
  priceCalculationStrategy?: ConfigSetting;
  distributorMargin?: ConfigSetting;
  module: string;
}

export interface WorkspaceConfigList {
  id: string;
  moduleName: string;
  activeSettings: string;
  lastUpdated: string;
}

export enum CatalogueView {
  ListWithImagesView = 'ListWithImagesView',
  ThumbnailView = 'ThumbnailView',
  ListView = 'ListView',
}

export interface FieldAutomationConfig {
  enableGeoTagging: boolean;
  geoFencingRadius: number;
  enableTripStockEntry: boolean;
  disableRetailingWithoutCheckIn: boolean;
}

export interface WabaTemplateResponse {
  id: string;
  createdDate: string;
  updatedDate: string;
  workspaceId: string;
  wabaId: string;
  whatsappPhoneNoId: any;
  whatsappPhoneNo: string;
  namespaceId: any;
  userToken: string;
  provider: string;
  sid: any;
  qualityRating: any;
  messageLimit: any;
  isDefault: boolean;
  active: boolean;
  status: string;
  displayName: string;
  profilePic: any;
  projectId: string;
  branch: string;
  tag: string;
  esLinkID: any;
  info: any;
  wabaTemplates: EachWabaTemplatesRes[];
  pagination: TemplateDetailsPagination;
}

export interface EachWabaTemplatesRes {
  id: string;
  createdDate: string;
  updatedDate: string;
  wabaId: string;
  category: string;
  whatsappConfigId: string;
  templateId: string;
  templateBody: TemplateBodyRes;
  templateName: string;
  status: string;
  health: string;
  branch: string;
  tag: string;
  language: string;
  action: string;
  isCustomized: boolean;
  templateDetails: TemplateDetailsRes;
}

export interface TemplateDetailsRes {
  name: string;
  parameter_format: string;
  components: TemplateDetailsResComponent[];
  language: string;
  status: string;
  category: string;
  id: string;
}
export interface TemplateBodyRes {
  name: string;
  category: string;
  components: TemplateDetailsResComponent[];
  language: string;
}

export interface TemplateDetailsResComponent {
  type: string;
  text?: string;
  example?: TemplateDetailsExample;
  cards?: TemplateDetailsCard[];
}

export interface TemplateDetailsExample {
  body_text: string[][];
}

export interface TemplateDetailsCard {
  components: Component2[];
}

export interface Component2 {
  type: string;
  format?: string;
  example?: Example2;
  text?: string;
  buttons?: ComponentButton[];
}

export interface Example2 {
  header_handle?: string[];
  body_text?: string[][];
}

export interface ComponentButton {
  type: string;
  text: string;
  url?: string;
  example?: string[];
}

export interface TemplateDetailsPagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export type TemplateStatus =
  | 'REJECTED'
  | 'APPROVED'
  | 'PENDING_DELETION'
  | 'FAIL'
  | 'SUCCESS';

export type Languages = 'en' | 'hi';

export type TemplateCategory = 'UTILITY' | 'MARKETING';

export enum ComponentTypeEnum {
  BODY = 'BODY',
  HEADER = 'HEADER',
  FOOTER = 'FOOTER',
  BUTTONS = 'BUTTONS',
}

export enum ButtonTypeEnum {
  URL = 'URL',
  QUICK_REPLY = 'QUICK_REPLY',
}

export interface ButtonType {
  type: ButtonTypeEnum;
  text: string;
  url?: string; // Optional for QUICK_REPLY, required for URL
  example?: string[];
}

export interface BodyComponent {
  type: ComponentTypeEnum.BODY;
  text: string;
  example: { body_text: string[][] };
}

export interface HeaderComponent {
  type: ComponentTypeEnum.HEADER;
  format: 'TEXT' | 'IMAGE' | 'VIDEO' | 'AUDIO' | 'DOCUMENT';
  url?: string | null | undefined;
  text?: string; // Only if format is TEXT
  example: { header_handle: string[] };
}

export interface FooterComponent {
  type: ComponentTypeEnum.FOOTER;
  text: string;
}

export interface ButtonsComponent {
  type: ComponentTypeEnum.BUTTONS;
  buttons: ButtonType[];
}

// Discriminated union for ComponentType
export type ComponentType =
  | BodyComponent
  | HeaderComponent
  | FooterComponent
  | ButtonsComponent;

export interface TemplateFilterPayload {
  status: TemplateStatus[];
  language: Languages[];
  category: TemplateCategory[];
}
export interface TemplateFilterRequest {
  payload: TemplateFilterPayload;
  sellerWorkspaceId: string;
}
