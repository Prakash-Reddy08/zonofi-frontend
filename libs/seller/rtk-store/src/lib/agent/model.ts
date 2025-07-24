export interface AgentSettingsGetRequest {
  sellerWorkspaceId: string;
  includeTasks?: boolean;
  includeGuidance?: boolean;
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
  tasks: AgentTasks[];
  guidance: AgentGuidance;
}

export enum AgentTasksEnum {
  ORDER = 'order',
  CATALOG = 'catalog',
  ACCOUNT = 'account',
  KNOWLEDGE = 'knowledge',
  LEDGER_INVOICE_OUTSTANDING = 'ledger_invoice_outstanding',
}

export enum AgentGuidanceEnum {
  COMMUNICATION_STYLE = 'communication_style',
  HANDOVER_ESCALATION = 'handover_escalation',
  ORDER = 'order',
  CATALOG = 'catalog',
  ACCOUNT = 'account',
  KNOWLEDGE = 'knowledge',
  LEDGER_INVOICE_OUTSTANDING = 'ledger_invoice_outstanding',
}

export interface AgentTasks {
  id: AgentTasksEnum;
  enabled: boolean;
}

export type AgentGuidance = Partial<
  Record<AgentGuidanceEnum, GuidancePrompt[]>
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

export interface SendWhatsappMessageResponse {
  message: string;
}

export interface SendWhatsappMessageRequest {
  params: {
    sellerWorkspaceId: string;
  };
  body: {
    object: string;
    entry: {
      id: string;
      changes: {
        value: {
          messaging_product: string;
          metadata: {
            display_phone_number: string;
            phone_number_id: string;
            workspace_id: string;
          };
          contacts: {
            profile: {
              name: string;
            };
            wa_id: string;
          }[];
          messages: {
            from: string;
            id: string;
            timestamp: string;
            type: string;
            context?: {
              id?: string;
            };

            text: {
              body: string;
            };
          }[];
        };
        field: string;
      }[];
    }[];
  };
}
