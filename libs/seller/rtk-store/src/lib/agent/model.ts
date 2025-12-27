export interface AgentSettingsGetRequest {
  sellerWorkspaceId: string;
  includeTasks?: boolean;
  includeGuidance?: boolean;
}

export interface AgentGuidanceGetRequest {
  sellerWorkspaceId: string;
  assistantId?: string;
}

export interface AgentPrompt {
  name: string;
  prompt: string;
  enabled: boolean;
}

export type GuidanceAssistantId =
  | 'order'
  | 'service_agent'
  | 'communication_style'
  | 'handover_escalation';

export type GuidanceKey =
  | 'order'
  | 'product_mapping'
  | 'quantity_resolution'
  | 'account'
  | 'catalog'
  | 'ledger_invoice_outstanding'
  | 'communication_style'
  | 'handover_escalation';

export enum AgentGuidanceAssistantIdEnum {
  ORDER = 'order',
  SERVICE_AGENT = 'service_agent',
}
export interface AgentGuidanceGetResponse {
  id: string;
  workspaceId: string;
  assistantId: GuidanceAssistantId;
  guidance: Record<GuidanceKey, AgentPrompt[]>;
  createdAt: string;
  updatedAt: string;
}

export interface AgentGuidanceUpdateResponse {
  id: string;
  workspaceId: string;
  assistantId: GuidanceAssistantId;
  guidance: Record<GuidanceKey, AgentPrompt[]>;
  createdAt: string;
  updatedAt: string;
}

export interface AgentGuidanceUpdateRequest {
  params: {
    sellerWorkspaceId: string;
  };
  body: {
    assistantId: GuidanceAssistantId;
    guidance: Record<GuidanceKey, AgentPrompt[]>;
  };
}

export interface AgentSettingsUpdateRequest extends Partial<AgentSettings> {
  sellerWorkspaceId: string;
}

export interface AgentSettingsResponse extends Partial<AgentSettings> {
  id: string;
  workspaceId: string;
  createdAt: string;
  updatedAt: string;
}

export interface AgentSettings {
  isBotEnabled: boolean;
  muteOutOfScopeResponse: boolean;
  tasks: AgentTasks[];
  guidance: AgentGuidance;
}

export enum AgentGuidanceTaskEnum {
  ORDER = 'order',
  CATALOG = 'catalog',
  ACCOUNT = 'account',
  KNOWLEDGE = 'knowledge',
  LEDGER_INVOICE_OUTSTANDING = 'ledger_invoice_outstanding',
  PARSE_PRODUCTS = 'product_mapping',
  IDENTIFY_QUANTITY = 'quantity_resolution',
  COMMUNICATION_STYLE = 'communication_style',
  HANDOVER_ESCALATION = 'handover_escalation',
}

export interface AgentTasks {
  id: AgentGuidanceTaskEnum;
  enabled: boolean;
}

export type AgentGuidance = Partial<
  Record<AgentGuidanceTaskEnum, AgentPrompt[]>
>;

export interface GuidancePrompt {
  name: string;
  prompt: string;
  enabled: boolean;
  audience?: GuidanceAudience;
}

export enum GuidanceAudienceEnum {
  SEGMENTS = 'segments',
  GROUPS = 'groups',
  INDIVIDUALS = 'individuals',
}

export interface BaseAudience {
  id: string;
  name: string;
}

export type AgentFlowStep = {
  id: string;
  title: string;
  status: string;
  order: number;
  createdAt: string;
};

export type AgentFlowOptIn = {
  id: string;
  optedIn: boolean;
  createdAt: string;
};

export type AgentFlowProgress = AgentFlowStep | AgentFlowOptIn;

export type GuidanceAudience = Record<GuidanceAudienceEnum, BaseAudience[]>;

export interface AudienceRequest {
  sellerWorkspaceId: string;
  pageNo?: number; // default: 1
  pageSize?: number; // default: 20
  searchKey?: string;
  sortBy?: string;
  sortDirection?: 'ASC' | 'DESC'; // default: "ASC"
  dontIncludePagination?: boolean;
  excludedAudience?: boolean;
  isActive?: 0 | 1; // default: true
  divisionIds?: string[]; // default: []
  customer_segment?: string[]; // default: []
  routes?: string[]; // default: []
  onboardingStatus?: string[]; // default: []
}
export interface AudienceResponse {
  customers: AudienceCustomer[];
  totalCount: number;
  startRecord: number;
  endRecord: number;
  status: string;
  statusCode: number;
}

export interface AudienceCustomer {
  id: string;
  name: string;
  mobile: string;
  phone: string;
  senderUserId: string;
  senderWorkspaceId: string;
  invitedWorkspaceId: string;
  status: string;
  isActive: number;
  createdDate: string;
  updatedDate: string;
  gstin: string;
  wgstin: string;
  businessPAN: null;
  distributorCode: string;
  postalCode: string;
  physicalAddress: string;
  companyName: string;
  stateId: string;
  countryId: string;
  cityName: string;
  email: string;
  grossCreditLimit: number;
  creditLimitPeriod: number;
  telephone: string;
  CSTNumber: string;
  distributorChannel: string;
  stateName: string;
  stateCode: string;
  cityCode: string;
  shippingAddress: string;
  cfaCount: number;
  divisionCount: string;
  routes: CustomerGroup[];
  customer_segment: CustomerGroup[];
  attributeValues: null;
}

interface CustomerGroup {
  channelId: string;
  channelName: string;
  folderType: string;
}

export interface UpdateAudienceRequest {
  sellerWorkspaceId: string;
  exclude: boolean;
  inviteIds: string[];
}

export interface CustomIntentsRequest {
  sellerWorkspaceId: string;
}

export interface customIntentsResponse {
  id: string;
  workspaceId: string;
  name: string;
  prompt: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}
