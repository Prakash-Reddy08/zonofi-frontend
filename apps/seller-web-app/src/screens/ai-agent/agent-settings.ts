import {
  AgentGuidance,
  AgentGuidanceEnum,
  AgentSettingsGetRequest,
  AgentSettingsUpdateRequest,
  AgentTasks,
  AgentTasksEnum,
  getWorkspaceId,
  GuidanceAudience,
  GuidancePrompt,
  useAppSelector,
  useLazyGetAgentSettingsQuery,
  useUpdateAgentSettingsMutation,
} from '@zonofi/seller-rtk-store';
import { useState } from 'react';

type GetAgentSettingsPayload = Omit<
  AgentSettingsGetRequest,
  'sellerWorkspaceId'
>;

type UpdateAgentSettingsPayload = Omit<
  AgentSettingsUpdateRequest,
  'sellerWorkspaceId'
>;

export interface GuidanceContent {
  id: AgentGuidanceEnum;
  title: string;
  prompts: GuidancePrompt[];
  expanded: boolean;
}

interface TaskContent {
  id: AgentTasksEnum;
  title: string;
  description: string;
}

export const TASK_DISPLAY: Record<AgentGuidanceEnum, string> = {
  [AgentGuidanceEnum.COMMUNICATION_STYLE]: 'Communication Style',
  [AgentGuidanceEnum.HANDOVER_ESCALATION]: 'Handover & Escalation',
  [AgentGuidanceEnum.ORDER]: 'Order',
  [AgentGuidanceEnum.CATALOG]: 'Catalogue',
  [AgentGuidanceEnum.ACCOUNT]: 'Collect Payments',
  [AgentGuidanceEnum.KNOWLEDGE]: 'Knowledge',
  [AgentGuidanceEnum.LEDGER_INVOICE_OUTSTANDING]:
    'Ledger, Outstanding & Invoices',
};

export const TASKS_DETAILS: TaskContent[] = [
  {
    id: AgentTasksEnum.ORDER,
    title: TASK_DISPLAY[AgentGuidanceEnum.ORDER],
    description:
      'The bot helps customers track their complete order history, place new orders through a shared catalog link, and view dispatch updates including delivery details. It simplifies the entire post-order communication.',
  },
  {
    id: AgentTasksEnum.CATALOG,
    title: TASK_DISPLAY[AgentGuidanceEnum.CATALOG],
    description:
      'The bot allows customers to explore available products and view applicable schemes or offers. This improves discovery and helps buyers make quicker, more informed purchase decisions.',
  },
  {
    id: AgentTasksEnum.LEDGER_INVOICE_OUTSTANDING,
    title: TASK_DISPLAY[AgentGuidanceEnum.LEDGER_INVOICE_OUTSTANDING],
    description:
      'The bot provides visibility into all past payments, lists invoices with their payment status, and shows the current account balance including outstanding amounts and available credit. This ensures transparency in financial transactions.',
  },
  {
    id: AgentTasksEnum.ACCOUNT,
    title: TASK_DISPLAY[AgentGuidanceEnum.ACCOUNT],
    description:
      'The bot securely shares the seller’s bank account and UPI details, enabling customers to make payments easily without back-and-forth coordination.',
  },
  {
    id: AgentTasksEnum.KNOWLEDGE,
    title: TASK_DISPLAY[AgentGuidanceEnum.KNOWLEDGE],
    description:
      'The bot searches through configured documents and support material to answer customer queries related to products, orders, payments, or processes, helping resolve issues instantly without human support',
  },
];

export type TaskItemData = TaskContent & { enabled: boolean };

function getTasksData(
  details: TaskContent[],
  config: AgentTasks[]
): TaskItemData[] {
  const configMap = new Map(config.map(({ id, enabled }) => [id, enabled]));

  return details.map((task) => ({
    ...task,
    enabled: configMap.get(task.id) ?? false,
  }));
}

export const useAgentSettings = () => {
  const [isUpdate, setIsUpdate] = useState(false);

  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchSettings, getSettingsResponse] = useLazyGetAgentSettingsQuery();
  const [updateSettings, updateSettingsResponse] =
    useUpdateAgentSettingsMutation();

  const getAgentSettings = (payload: GetAgentSettingsPayload) => {
    fetchSettings({ sellerWorkspaceId: workspaceId, ...payload });
    setIsUpdate(false);
  };

  const updateAgentSettings = (payload: UpdateAgentSettingsPayload) => {
    updateSettings({ sellerWorkspaceId: workspaceId, ...payload });
    setIsUpdate(true);
  };

  const updateTasksData = (tasks: AgentTasks[]): TaskItemData[] => {
    return getTasksData(TASKS_DETAILS, tasks);
  };

  const updateGuidanceData = (
    guidance: AgentGuidance,
    expandedItems: AgentGuidanceEnum[]
  ): GuidanceContent[] => {
    return Object.entries(guidance).map(([key, prompts]) => ({
      id: key as AgentGuidanceEnum,
      title: TASK_DISPLAY[key as AgentGuidanceEnum] || key,
      prompts,
      expanded: expandedItems.includes(key as AgentGuidanceEnum),
    }));
  };

  const expandedSelectedGuidance = (
    guidance: GuidanceContent[],
    id: AgentGuidanceEnum,
    isAddNew?: boolean
  ): GuidanceContent[] => {
    return guidance.map((item) => ({
      ...item,
      expanded: isAddNew
        ? true
        : id === item.id
        ? !item.expanded
        : item.expanded,
    }));
  };

  const updateGuidance = (key: AgentGuidanceEnum, data: GuidancePrompt[]) => {
    updateAgentSettings({ guidance: { [key]: data } });
  };

  const onUpdatePrompt = (
    guidance: GuidanceContent[],
    key: AgentGuidanceEnum,
    promptId: number,
    promptKey: keyof GuidancePrompt,
    value: string | boolean | GuidanceAudience
  ) => {
    const currentGuidance = guidance.find(({ id }) => id === key);
    if (currentGuidance) {
      let currentPrompt = currentGuidance.prompts[promptId];
      if (currentPrompt) {
        const typedValue =
          promptKey === 'audience'
            ? (value as GuidanceAudience)
            : promptKey === 'enabled'
            ? Boolean(value)
            : String(value);
        currentPrompt = { ...currentPrompt, [promptKey]: typedValue };
        const updatedPrompts = currentGuidance.prompts.map((prompt, idx) =>
          idx === promptId ? currentPrompt : prompt
        );
        updateGuidance(key, updatedPrompts);
      }
    }
  };

  const onAddPrompt = (
    guidance: GuidanceContent[],
    key: AgentGuidanceEnum,
    prompt: GuidancePrompt
  ) => {
    const currentGuidance = guidance.find(({ id }) => id === key);
    if (currentGuidance) {
      const prompts = [...currentGuidance.prompts];
      prompts.push(prompt);
      updateGuidance(key, prompts);
    }
  };

  const onDeletePrompt = (
    guidance: GuidanceContent[],
    key: AgentGuidanceEnum,
    promptId: number
  ) => {
    const currentGuidance = guidance.find(({ id }) => id === key);
    if (currentGuidance) {
      const prompts = currentGuidance.prompts.filter(
        (_, idx) => idx !== promptId
      );
      updateGuidance(key, prompts);
    }
  };

  return {
    getAgentSettings,
    updateAgentSettings,
    settingsResponse: isUpdate ? updateSettingsResponse : getSettingsResponse,
    updateTasksData,
    updateGuidanceData,
    expandedSelectedGuidance,
    onUpdatePrompt,
    onAddPrompt,
    onDeletePrompt,
  };
};
