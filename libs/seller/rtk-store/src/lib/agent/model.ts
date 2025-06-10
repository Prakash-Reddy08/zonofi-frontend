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
