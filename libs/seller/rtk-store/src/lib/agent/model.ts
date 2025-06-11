export interface AgentSettingsRequest extends Partial<AgentSettings> {
  sellerWorkspaceId: string;
}

export interface AgentSettings {
  id: string;
  isBotEnabled: boolean;
  workspaceId: string;
  settings: null;
  createdAt: string;
  updatedAt: string;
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
