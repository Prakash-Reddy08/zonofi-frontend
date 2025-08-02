import {
  AgentGuidanceUpdateRequest,
  AgentGuidanceGetRequest,
  AgentSettingsGetRequest,
  AgentSettingsUpdateRequest,
  AgentTasks,
  getWorkspaceId,
  useAppSelector,
  useLazyGetAgentGuidanceQuery,
  useLazyGetAgentSettingsQuery,
  useUpdateAgentGuidanceMutation,
  useUpdateAgentSettingsMutation,
  AgentPrompt,
  AgentGuidanceAssistantIdEnum,
  AgentGuidanceTaskEnum,
  GuidanceAssistantId,
  GuidanceKey,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS } from '@zonofi/shared';
import React, { useState } from 'react';

type GetAgentSettingsPayload = Omit<
  AgentSettingsGetRequest,
  'sellerWorkspaceId'
>;

type UpdateAgentSettingsPayload = Omit<
  AgentSettingsUpdateRequest,
  'sellerWorkspaceId'
>;

export interface GuidanceContent {
  id: AgentGuidanceTaskEnum;
  title: string;
  prompts: AgentPrompt[];
  expanded: boolean;
}

export type AgentGuidance = Record<GuidanceAssistantId, GuidanceContent[]>[];

export type GuidanceEntries = Record<
  GuidanceAssistantId,
  AgentGuidanceTaskEnum[]
>;

interface TaskContent {
  id: AgentGuidanceTaskEnum;
  title: string;
  description: string;
}

export const agentTaskToIconMap: Record<
  AgentGuidanceTaskEnum,
  React.FunctionComponent<
    React.SVGProps<SVGSVGElement> & {
      title?: string;
    }
  >
> = {
  [AgentGuidanceTaskEnum.ORDER]: SHARED_SVGS.OrderAgent,
  [AgentGuidanceTaskEnum.CATALOG]: SHARED_SVGS.Product,
  [AgentGuidanceTaskEnum.ACCOUNT]: SHARED_SVGS.PaymentAgent,
  [AgentGuidanceTaskEnum.LEDGER_INVOICE_OUTSTANDING]: SHARED_SVGS.Ledger,
  [AgentGuidanceTaskEnum.IDENTIFY_QUANTITY]: SHARED_SVGS.Search,
  [AgentGuidanceTaskEnum.PARSE_PRODUCTS]: SHARED_SVGS.Parse,
};

export enum AgentGuidanceKeyEnum {
  order = 'Order',
  service_agent = 'Service Agent',
}

export const assistantIdToTaskIdMap: GuidanceEntries = {
  order: [
    AgentGuidanceTaskEnum.PARSE_PRODUCTS,
    AgentGuidanceTaskEnum.IDENTIFY_QUANTITY,
  ],
  service_agent: [
    AgentGuidanceTaskEnum.ORDER,
    AgentGuidanceTaskEnum.CATALOG,
    AgentGuidanceTaskEnum.ACCOUNT,
    AgentGuidanceTaskEnum.LEDGER_INVOICE_OUTSTANDING,
  ],
};

export const AGENT_TASK_DISPLAY: Record<AgentGuidanceTaskEnum, string> = {
  [AgentGuidanceTaskEnum.ORDER]: 'Order',
  [AgentGuidanceTaskEnum.CATALOG]: 'Catalogue',
  [AgentGuidanceTaskEnum.ACCOUNT]: 'Collect Payments',
  [AgentGuidanceTaskEnum.LEDGER_INVOICE_OUTSTANDING]:
    'Ledger, Outstanding & Invoices',
  [AgentGuidanceTaskEnum.PARSE_PRODUCTS]: 'Parse Products',
  [AgentGuidanceTaskEnum.IDENTIFY_QUANTITY]: 'Identify Quantity',
};

export const TASKS_DETAILS: TaskContent[] = [
  {
    id: AgentGuidanceTaskEnum.ORDER,
    title: AGENT_TASK_DISPLAY[AgentGuidanceTaskEnum.ORDER],
    description:
      'The bot helps customers track their complete order history, place new orders through a shared catalog link, and view dispatch updates including delivery details. It simplifies the entire post-order communication.',
  },
  {
    id: AgentGuidanceTaskEnum.CATALOG,
    title: AGENT_TASK_DISPLAY[AgentGuidanceTaskEnum.CATALOG],
    description:
      'The bot allows customers to explore available products and view applicable schemes or offers. This improves discovery and helps buyers make quicker, more informed purchase decisions.',
  },
  {
    id: AgentGuidanceTaskEnum.LEDGER_INVOICE_OUTSTANDING,
    title: AGENT_TASK_DISPLAY[AgentGuidanceTaskEnum.LEDGER_INVOICE_OUTSTANDING],
    description:
      'The bot provides visibility into all past payments, lists invoices with their payment status, and shows the current account balance including outstanding amounts and available credit. This ensures transparency in financial transactions.',
  },
  {
    id: AgentGuidanceTaskEnum.ACCOUNT,
    title: AGENT_TASK_DISPLAY[AgentGuidanceTaskEnum.ACCOUNT],
    description:
      'The bot securely shares the seller’s bank account and UPI details, enabling customers to make payments easily without back-and-forth coordination.',
  },
  {
    id: AgentGuidanceTaskEnum.PARSE_PRODUCTS,
    title: AGENT_TASK_DISPLAY[AgentGuidanceTaskEnum.PARSE_PRODUCTS],
    description:
      'The bot searches through configured documents and support material to answer customer queries related to products, orders, payments, or processes, helping resolve issues instantly without human support',
  },
  {
    id: AgentGuidanceTaskEnum.IDENTIFY_QUANTITY,
    title: AGENT_TASK_DISPLAY[AgentGuidanceTaskEnum.IDENTIFY_QUANTITY],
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
  const [fetchAgentGuidanceSettings, getAgentGuidanceSettingsResponse] =
    useLazyGetAgentGuidanceQuery();
  const [updateSettings, updateSettingsResponse] =
    useUpdateAgentSettingsMutation();
  const [updateAgentGuidanceApi, updateAgentGuidanceResponse] =
    useUpdateAgentGuidanceMutation();

  const getAgentSettings = (payload: GetAgentSettingsPayload) => {
    fetchSettings({ sellerWorkspaceId: workspaceId, ...payload });
    setIsUpdate(false);
  };

  const getAgentGuidanceSettings = (
    paylaod: Omit<AgentGuidanceGetRequest, 'sellerWorkspaceId'>
  ) => {
    fetchAgentGuidanceSettings({
      sellerWorkspaceId: workspaceId,
      ...paylaod,
    });
  };

  const updateAgentSettings = (
    payload: Omit<AgentGuidanceUpdateRequest, 'params'>
  ) => {
    updateAgentGuidanceApi({
      params: { sellerWorkspaceId: workspaceId },
      ...payload,
    });
    setIsUpdate(true);
  };

  const updateAgentGuidance = (
    payload: Omit<AgentGuidanceUpdateRequest, 'params'>
  ) => {
    updateAgentGuidanceApi({
      params: { sellerWorkspaceId: workspaceId },
      ...payload,
    });
    setIsUpdate(true);
  };

  const updateTasksData = (tasks: AgentTasks[]): TaskItemData[] => {
    return getTasksData(TASKS_DETAILS, tasks);
  };

  const updateAgentGuidanceData = (
    guidance: Record<AgentGuidanceTaskEnum, AgentPrompt[]>,
    expandedItems: AgentGuidanceAssistantIdEnum[]
  ): GuidanceContent[] => {
    return Object.entries(guidance).map(
      ([key, prompts]) =>
        ({
          id: key as AgentGuidanceTaskEnum,
          title: AGENT_TASK_DISPLAY[key as AgentGuidanceTaskEnum] || key,
          prompts,
          expanded: expandedItems.includes(key as AgentGuidanceAssistantIdEnum),
        } as GuidanceContent)
    );
  };

  const expandedSelectedGuidance = (
    guidance: AgentGuidance,
    id: AgentGuidanceTaskEnum,
    isAddNew?: boolean
  ): AgentGuidance => {
    console.log('params: ', guidance, id, isAddNew);
    const guidanceKey =
      Object.entries(assistantIdToTaskIdMap)?.find(([key, val]) =>
        val.includes(id)
      )?.[0] || '';
    return guidance.map((gItem) => {
      if (Object.keys(gItem).includes(guidanceKey)) {
        return {
          ...gItem,
          [guidanceKey as GuidanceAssistantId]: gItem[
            guidanceKey as GuidanceAssistantId
          ].map((item) => {
            return item?.id === id
              ? {
                  ...item,
                  expanded:
                    id === item.id
                      ? isAddNew
                        ? true
                        : !item.expanded
                      : item.expanded,
                }
              : item;
          }),
        };
      } else {
        return gItem;
      }
    });
  };

  const updateGuidance = (
    id: GuidanceAssistantId,
    key: AgentGuidanceTaskEnum,
    data: AgentPrompt[],
    agentGuidance: AgentGuidance
  ) => {
    const currentGuidance = agentGuidance?.find((item) =>
      Object.keys(item).includes(id)
    )?.[id];
    let updatedPromptGuidance: any = {};
    if (currentGuidance) {
      currentGuidance?.forEach((guidance) => {
        if (guidance?.id === key) {
          updatedPromptGuidance[guidance?.id] = data;
        } else {
          updatedPromptGuidance[guidance?.id] = guidance?.prompts;
        }
      });
    }
    updateAgentGuidance({
      body: {
        assistantId: id,
        guidance: updatedPromptGuidance as Record<GuidanceKey, AgentPrompt[]>,
      },
    });
  };

  const onUpdatePrompt = (
    assistantId: GuidanceAssistantId,
    guidance: AgentGuidance,
    key: AgentGuidanceTaskEnum,
    promptId: number,
    promptKey: keyof AgentPrompt,
    value: string | boolean
  ) => {
    const guidanceKey =
      Object.entries(assistantIdToTaskIdMap)?.find(([guidanceKey, val]) =>
        val.includes(key as AgentGuidanceTaskEnum)
      )?.[0] || '';
    const currentGuidance = guidance?.find((item) =>
      Object.keys(item).includes(guidanceKey)
    );
    if (currentGuidance) {
      let currentPrompt = currentGuidance[
        guidanceKey as GuidanceAssistantId
      ].find((guidance) => guidance?.id === key)?.prompts[promptId];
      if (currentPrompt) {
        const typedValue =
          promptKey === 'enabled' ? Boolean(value) : String(value);
        currentPrompt = { ...currentPrompt, [promptKey]: typedValue };
        const updatedPrompts = currentGuidance[
          guidanceKey as GuidanceAssistantId
        ]
          .find((guidance) => guidance?.id === key)
          ?.prompts.map((prompt, idx) =>
            idx === promptId ? currentPrompt : prompt
          )
          .filter((prompt): prompt is AgentPrompt => prompt !== undefined);
        updatedPrompts &&
          updateGuidance(assistantId, key, updatedPrompts, guidance);
      }
    }
  };

  const onDeleteGuidance = (
    assistantId: GuidanceAssistantId,
    key: AgentGuidanceTaskEnum,
    agentGuidance: AgentGuidance
  ) => {
    const updatedAgentGuidancePayload = agentGuidance
      .find((item) => Object.keys(item).includes(assistantId))
      ?.[assistantId].filter((item) => item.id !== key);
    console.log('updatedAgentGUidancePayload : ', updatedAgentGuidancePayload);
    let updatedGuidanceContent: any = {};
    updatedAgentGuidancePayload?.forEach(
      (gItem) => (updatedGuidanceContent[gItem.id] = gItem?.prompts)
    );
    const updateAgentGuidanceApiPayload = {
      body: {
        assistantId,
        guidance: updatedGuidanceContent as Record<
          AgentGuidanceTaskEnum,
          AgentPrompt[]
        >,
      },
    };
    updateAgentGuidance(updateAgentGuidanceApiPayload);
  };

  const onAddPrompt = (
    assistantId: GuidanceAssistantId,
    guidance: AgentGuidance,
    key: AgentGuidanceTaskEnum,
    prompt: AgentPrompt
  ) => {
    const currentGuidance = guidance
      .find((gItem) => Object.keys(gItem).includes(assistantId))
      ?.[assistantId]?.find((item) => item.id === key);
    if (currentGuidance) {
      const prompts = [...currentGuidance.prompts];
      prompts.push(prompt);
      updateGuidance(assistantId, key, prompts, guidance);
    }
  };

  const onDeletePrompt = (
    assistantId: GuidanceAssistantId,
    guidance: AgentGuidance,
    key: AgentGuidanceTaskEnum,
    promptId: number
  ) => {
    const currentGuidance = guidance
      .find((gItem) => Object.keys(gItem).includes(assistantId))
      ?.[assistantId]?.find((item) => item.id === key);
    if (currentGuidance) {
      const prompts = currentGuidance.prompts.filter(
        (_, idx) => idx !== promptId
      );
      updateGuidance(assistantId, key, prompts, guidance);
    }
  };

  return {
    getAgentSettings,
    getAgentGuidanceSettings,
    getAgentGuidanceSettingsResponse,
    updateAgentGuidance,
    updateAgentGuidanceResponse,
    updateAgentSettings,
    settingsResponse: isUpdate ? updateSettingsResponse : getSettingsResponse,
    updateTasksData,
    updateGuidanceData: updateAgentGuidanceData,
    expandedSelectedGuidance,
    onUpdatePrompt,
    onAddPrompt,
    onDeletePrompt,
    onDeleteGuidance,
  };
};
