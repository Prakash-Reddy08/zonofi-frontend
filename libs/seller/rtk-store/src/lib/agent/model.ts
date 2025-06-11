export interface AgentSettingsGetRequest extends Partial<AgentSettings> {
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
}

export enum AgentTasksEnum {
  ORDER = 'list_orders',
  CATALOGUE = 'share_catalogue_link',
  PRODUCT = 'list_products',
  PAYMENT = 'list_payments',
  INVOICE = 'list_invoices',
  DISPATCH = 'list_dispatches',
  BALANCE = 'party_account_bool_balance',
  SCHEMES = 'list_schemes',
  ACCOUNT = 'account_details',
}

export enum AgentGuidanceEnum {
  ORDER = 'list_orders',
  CATALOGUE = 'share_catalogue_link',
  PRODUCT = 'list_products',
  PAYMENT = 'list_payments',
  INVOICE = 'list_invoices',
  DISPATCH = 'list_dispatches',
  BALANCE = 'party_account_book_balance',
  SCHEMES = 'list_schemes',
  ACCOUNT = 'account_details',
  COMMUNICATION_STYLE = 'communication_style',
  HANDOVER_ESCALATION = 'handover_escalation',
}

export interface AgentTasks {
  id: AgentTasksEnum;
  enabled: boolean;
}
