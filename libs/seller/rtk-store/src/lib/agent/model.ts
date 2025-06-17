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

export interface AgentFlowProgress {
  id: string;
  title: string;
  status: string;
  order: number;
  createdAt: string;
}

export type GuidanceAudience = Record<GuidanceAudienceEnum, BaseAudience[]>;
