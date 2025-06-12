import {
  AgentGuidance,
  AgentGuidanceEnum,
  AgentSettingsGetRequest,
  AgentSettingsUpdateRequest,
  AgentTasks,
  AgentTasksEnum,
  getWorkspaceId,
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

function getEnumKeyByValue<T extends Record<string, string>>(
  enumObj: T,
  value: string
): keyof T | undefined {
  return (Object.keys(enumObj) as (keyof T)[]).find(
    (key) => enumObj[key] === value
  );
}

export const TASKS_DETAILS: TaskContent[] = [
  {
    id: AgentTasksEnum.ORDER,
    title: getEnumKeyByValue(AgentTasksEnum, AgentTasksEnum.ORDER),
    description:
      'Let ZÖAI respond to order-related queries such as: _“What have I ordered recently?”_, _“Order status?”_, or _“Can I place the same order again?”_ Best used when order history is synced or uploaded regularly.',
  },
  {
    id: AgentTasksEnum.CATALOGUE,
    title: getEnumKeyByValue(AgentTasksEnum, AgentTasksEnum.CATALOGUE),
    description:
      'Enable this for ZÖAI to share the digital product catalogue link when buyers request the latest product list or ask _“Show me your catalogue.”_',
  },
  {
    id: AgentTasksEnum.PRODUCT,
    title: getEnumKeyByValue(AgentTasksEnum, AgentTasksEnum.PRODUCT),
    description:
      'Allow ZÖAI to answer product-specific questions like: _“Available SKUs?”_, _“Show me product X”_, or _“What are the variants?”_ Ideal when a product master with images and details is uploaded.',
  },
  {
    id: AgentTasksEnum.PAYMENT,
    title: getEnumKeyByValue(AgentTasksEnum, AgentTasksEnum.PAYMENT),
    description:
      'Let ZÖAI handle payment-related queries such as: _“Have you received my payment?”_, _“What’s pending?”_, or _“Send payment link.”_ Make sure payment data is up-to-date from your ERP or uploads.',
  },
  {
    id: AgentTasksEnum.INVOICE,
    title: getEnumKeyByValue(AgentTasksEnum, AgentTasksEnum.INVOICE),
    description:
      'Enable invoice responses for queries like: _“Share invoice copy”_, _“Invoice pending?”_, or _“Invoice amount for Order #123.”_ Relies on synced or uploaded invoice documents.',
  },
  {
    id: AgentTasksEnum.DISPATCH,
    title: getEnumKeyByValue(AgentTasksEnum, AgentTasksEnum.DISPATCH),
    description:
      'Let ZÖAI respond with dispatch updates including: _“When was it dispatched?”_, _“Share LR/Docket number”_, or _“Delivery status.”_ Works best when dispatch notes or policies are available.',
  },
  {
    id: AgentTasksEnum.BALANCE,
    title: getEnumKeyByValue(AgentTasksEnum, AgentTasksEnum.BALANCE),
    description:
      'Allow ZÖAI to answer account balance and ledger questions like: _“What’s my outstanding?”_, _“Credit limit?”_, or _“Share ledger.”_ Useful only when regular balance/ledger data is available.',
  },
  {
    id: AgentTasksEnum.SCHEMES,
    title: getEnumKeyByValue(AgentTasksEnum, AgentTasksEnum.SCHEMES),
    description:
      'Enable this for promotional communication. ZÖAI can reply to: _“What offers are active?”_, _“Any schemes on product X?”_, or _“Share scheme details.”_ Requires scheme uploads or campaign configurations.',
  },
  {
    id: AgentTasksEnum.ACCOUNT,
    title: getEnumKeyByValue(AgentTasksEnum, AgentTasksEnum.ACCOUNT),
    description:
      'Let ZÖAI respond to customer-specific account details such as: _“My GST info?”_, _“Registered mobile?”_, or _“Who is my account manager?”_ Works well when customer master data is in place.',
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
      title: getEnumKeyByValue(AgentGuidanceEnum, key),
      prompts,
      expanded: expandedItems.includes(key as AgentGuidanceEnum),
    }));
  };

  const expandedSelectedGuidance = (
    guidance: GuidanceContent[],
    id: AgentGuidanceEnum
  ): GuidanceContent[] => {
    return guidance.map((item) => ({
      ...item,
      expanded: id === item.id ? !item.expanded : item.expanded,
    }));
  };

  return {
    getAgentSettings,
    updateAgentSettings,
    settingsResponse: isUpdate ? updateSettingsResponse : getSettingsResponse,
    updateTasksData,
    updateGuidanceData,
    expandedSelectedGuidance,
  };
};
