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
  AgentGuidanceGetResponse,
  kycApi,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS } from '@zonofi/shared';
import { isEmpty } from 'lodash';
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

export type AgentGuidance = Record<GuidanceAssistantId, GuidanceContent[]>;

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
  [AgentGuidanceTaskEnum.KNOWLEDGE]: SHARED_SVGS.KnowledgeAgent,
  [AgentGuidanceTaskEnum.COMMUNICATION_STYLE]: SHARED_SVGS.Chat,
  [AgentGuidanceTaskEnum.HANDOVER_ESCALATION]: SHARED_SVGS.Esacalate,
};

export enum AgentGuidanceKeyEnum {
  order = 'Order',
  service_agent = 'Service Agent',
  communication_style = 'Communication',
  handover_escalation = 'Handover & Escalation',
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
    AgentGuidanceTaskEnum.KNOWLEDGE,
  ],
  communication_style: [AgentGuidanceTaskEnum.COMMUNICATION_STYLE],
  handover_escalation: [AgentGuidanceTaskEnum.HANDOVER_ESCALATION],
};

export const AGENT_TASK_DISPLAY: Record<AgentGuidanceTaskEnum, string> = {
  [AgentGuidanceTaskEnum.ORDER]: 'Order',
  [AgentGuidanceTaskEnum.CATALOG]: 'Catalogue',
  [AgentGuidanceTaskEnum.ACCOUNT]: 'Collect Payments',
  [AgentGuidanceTaskEnum.LEDGER_INVOICE_OUTSTANDING]:
    'Ledger, Outstanding & Invoices',
  [AgentGuidanceTaskEnum.PARSE_PRODUCTS]: 'Parse Products',
  [AgentGuidanceTaskEnum.IDENTIFY_QUANTITY]: 'Identify Quantity',
  [AgentGuidanceTaskEnum.KNOWLEDGE]: 'Knowledge',
  [AgentGuidanceTaskEnum.COMMUNICATION_STYLE]: 'Communication',
  [AgentGuidanceTaskEnum.HANDOVER_ESCALATION]: 'Handover & Escalation',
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
    id: AgentGuidanceTaskEnum.KNOWLEDGE,
    title: AGENT_TASK_DISPLAY[AgentGuidanceTaskEnum.KNOWLEDGE],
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
    setIsUpdate(false);
  };

  const updateAgentSettings = (payload: UpdateAgentSettingsPayload) => {
    updateSettings({ sellerWorkspaceId: workspaceId, ...payload });
    setIsUpdate(true);
  };

  const updateAgentGuidance = (
    payload: Omit<AgentGuidanceUpdateRequest, 'params'>
  ) => {
    const { guidance, assistantId } = payload.body;
    if (
      assistantId === 'communication_style' ||
      assistantId === 'handover_escalation'
    ) {
      updateAgentSettings({
        guidance: { [assistantId]: guidance[assistantId] },
      });
    } else {
      updateAgentGuidanceApi({
        params: { sellerWorkspaceId: workspaceId },
        ...payload,
      });
    }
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
        }) as GuidanceContent
    );
  };

  const expandedSelectedGuidance = (
    guidance: AgentGuidance,
    id: AgentGuidanceTaskEnum,
    isAddNew?: boolean
  ): AgentGuidance => {
    const guidanceKey = Object.entries(assistantIdToTaskIdMap)?.find(
      ([_, val]) => val.includes(id)
    )?.[0] as GuidanceAssistantId;
    const tempGuidance = { ...guidance };
    tempGuidance[guidanceKey] = tempGuidance[guidanceKey].map((item) => {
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
    });
    return tempGuidance;
  };

  const updateGuidance = (
    id: GuidanceAssistantId,
    key: AgentGuidanceTaskEnum,
    data: AgentPrompt[],
    agentGuidance: AgentGuidance
  ) => {
    const currentGuidance = agentGuidance[id];
    const updatedPromptGuidance: any = {};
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
    const guidanceKey = Object.entries(assistantIdToTaskIdMap)?.find(
      ([_, val]) => val.includes(key as AgentGuidanceTaskEnum)
    )?.[0] as GuidanceAssistantId;
    const currentGuidance = guidance[guidanceKey];
    if (currentGuidance) {
      let currentPrompt = currentGuidance.find(
        (guidance) => guidance?.id === key
      )?.prompts[promptId];
      if (currentPrompt) {
        const typedValue =
          promptKey === 'enabled' ? Boolean(value) : String(value);
        currentPrompt = { ...currentPrompt, [promptKey]: typedValue };
        const updatedPrompts = currentGuidance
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
    const updatedAgentGuidancePayload = agentGuidance?.[assistantId].filter(
      (item) => item.id !== key
    );
    console.log('updatedAgentGUidancePayload : ', updatedAgentGuidancePayload);
    const updatedGuidanceContent: any = {};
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
    const currentGuidance = guidance?.[assistantId]?.find(
      (item) => item.id === key
    );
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
    const currentGuidance = guidance?.[assistantId]?.find(
      (item) => item.id === key
    );
    if (currentGuidance) {
      const prompts = currentGuidance.prompts.filter(
        (_, idx) => idx !== promptId
      );
      updateGuidance(assistantId, key, prompts, guidance);
    }
  };

  const manipulateAgentGuidanceResponse = ({
    currentState,
    assistantId,
    response,
  }: {
    currentState: AgentGuidance;
    assistantId: GuidanceAssistantId;
    response: AgentGuidanceGetResponse;
  }): Partial<AgentGuidance> => {
    const acc: Partial<AgentGuidance> = {};
    const olderState = currentState?.[assistantId] || [];
    console.log('oldState : ', olderState);
    const expandedItems = Object.entries(response?.guidance || {})
      .map(([key, prompts]) => ({
        id: key as AgentGuidanceTaskEnum,
        title: AGENT_TASK_DISPLAY[key as AgentGuidanceTaskEnum] || key,
        prompts,
        expanded: olderState?.find((x) => x.id === key)?.expanded ?? false,
      }))
      .filter(
        ({ prompts, id }) =>
          prompts.length > 0 ||
          [
            AgentGuidanceTaskEnum.COMMUNICATION_STYLE,
            AgentGuidanceTaskEnum.HANDOVER_ESCALATION,
          ].includes(id)
      );
    if (assistantId?.length === 0 && response.id === 'common-guidance') {
      expandedItems.forEach((item) => {
        const id = item.id as GuidanceAssistantId;
        if (!acc[id]) acc[id] = [];
        acc[id].push(item);
      });
    } else if (assistantId?.length !== 0) {
      acc[assistantId] = expandedItems;
    }
    return acc;
  };

  const convertAgentGuidanceToResponseStructure = (
    agentGuidance: AgentGuidance
  ) => {
    const agentGuidanceResponseStructure: Partial<AgentGuidanceGetResponse>[] =
      Object.entries(agentGuidance)?.map(([key, val]) => {
        const guidanceObj = val?.reduce(
          (acc, item) => {
            acc[item.id as GuidanceKey] = item.prompts as AgentPrompt[];
            return { ...acc };
          },
          {} as Record<GuidanceKey, AgentPrompt[]>
        );

        return {
          assistantId: key as GuidanceAssistantId,
          guidance: guidanceObj,
        };
      });
    return agentGuidanceResponseStructure;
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
    manipulateAgentGuidanceResponse,
    convertAgentGuidanceToResponseStructure,
  };
};
