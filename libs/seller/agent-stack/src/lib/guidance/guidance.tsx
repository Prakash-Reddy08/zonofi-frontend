import React, { useEffect, useRef, useState } from 'react';
import {
  GuidanceContent,
  AGENT_TASK_DISPLAY,
  useAgentSettings,
  AgentGuidance,
  assistantIdToTaskIdMap,
  AgentGuidanceKeyEnum,
  GuidanceEntries,
  agentTaskToIconMap,
} from '../agent-settings/use-agent-settings';
import {
  AgentGuidanceTaskEnum,
  AgentPrompt,
  GuidanceAssistantId,
  GuidanceKey,
} from '@zonofi/seller-rtk-store';
import { GuidanceItem } from './guidance-item';
import { CustomSvg, SHARED_SVGS } from '@zonofi/shared';
import { ChatPreview } from '../chat-preview/chat-preview';
import Skeleton from '@mui/material/Skeleton';
import Popup from 'reactjs-popup';
import { PopupActions } from 'reactjs-popup/dist/types';

export const Guidance: React.FC = () => {
  const {
    getAgentGuidanceSettings,
    getAgentGuidanceSettingsResponse,
    updateAgentGuidanceResponse,
    settingsResponse,
    expandedSelectedGuidance,
    updateAgentGuidance,
    onUpdatePrompt,
    onAddPrompt,
    onDeletePrompt,
    onDeleteGuidance,
    manipulateAgentGuidanceResponse,
  } = useAgentSettings();

  const [agentGuidance, setAgentGuidance] = useState<AgentGuidance>();
  const [newGuidance, setNewGuidance] = useState<GuidanceEntries>();

  const popupRef = useRef<PopupActions>(null);

  useEffect(() => {
    getAgentGuidanceSettings({});
  }, []);

  useEffect(() => {
    if (
      getAgentGuidanceSettingsResponse &&
      getAgentGuidanceSettingsResponse.isSuccess
    ) {
      const guidanceResponse = getAgentGuidanceSettingsResponse?.data || [];
      const guidanceItems: AgentGuidance = guidanceResponse.reduce(
        (acc, guidance) => {
          const data = manipulateAgentGuidanceResponse({
            currentState: agentGuidance as AgentGuidance,
            assistantId: guidance.assistantId,
            response: guidance,
          });
          return { ...acc, ...data };
        },
        {} as AgentGuidance
      );
      setAgentGuidance(guidanceItems);
      const guidanceEntries = Object.fromEntries(
        Object.entries(assistantIdToTaskIdMap).map(([key, val]) => {
          const assistantId = key as GuidanceAssistantId;
          const existingGuidances =
            guidanceItems?.[assistantId]?.map(({ id }) => id) ?? [];
          const newGuidances = val.filter(
            (x) => !existingGuidances.includes(x)
          );
          return [key, newGuidances];
        })
      ) as GuidanceEntries;
      console.log('expanded items guidanceEntires : ', guidanceEntries);
      setNewGuidance(guidanceEntries);
    } else {
      setNewGuidance(assistantIdToTaskIdMap);
    }
  }, [getAgentGuidanceSettingsResponse]);

  useEffect(() => {
    if (updateAgentGuidanceResponse?.isSuccess || settingsResponse.isSuccess) {
      getAgentGuidanceSettings({});
    }
  }, [updateAgentGuidanceResponse, settingsResponse]);

  const setExpanded = (id: AgentGuidanceTaskEnum, isAddNew?: boolean) => {
    const updated = expandedSelectedGuidance(
      agentGuidance as AgentGuidance,
      id,
      isAddNew
    );
    setAgentGuidance(updated);
  };

  const updatePrompt = (
    assistantId: GuidanceAssistantId,
    key: AgentGuidanceTaskEnum,
    promptId: number,
    promptKey: keyof AgentPrompt,
    value: string | boolean
  ) => {
    onUpdatePrompt(
      assistantId,
      agentGuidance as AgentGuidance,
      key,
      promptId,
      promptKey,
      value
    );
  };

  const addNewPrompt = (
    assistantId: GuidanceAssistantId,
    key: AgentGuidanceTaskEnum,
    prompt: AgentPrompt
  ) => {
    onAddPrompt(assistantId, agentGuidance as AgentGuidance, key, prompt);
  };

  const deletePrompt = (
    assistantId: GuidanceAssistantId,
    key: AgentGuidanceTaskEnum,
    promptId: number
  ) => {
    onDeletePrompt(assistantId, agentGuidance as AgentGuidance, key, promptId);
  };

  const deleteGuidance = (
    assistantId: GuidanceAssistantId,
    key: AgentGuidanceTaskEnum
  ) => {
    onDeleteGuidance(assistantId, key, agentGuidance as AgentGuidance);
  };

  const onAddNewGuidance = (
    assistantId: GuidanceAssistantId,
    key: AgentGuidanceTaskEnum
  ) => {
    console.log('adding new guidnace for : ', { assistantId, key });
    const newGuidance: GuidanceContent = {
      expanded: true,
      id: key,
      prompts: [],
      title: AGENT_TASK_DISPLAY[key],
    };
    if (agentGuidance) {
      const tempGuidance = { ...agentGuidance };
      tempGuidance[assistantId] = [...agentGuidance[assistantId], newGuidance];
      setAgentGuidance(tempGuidance);
      const guidanceUpdatePayload = tempGuidance[assistantId];
      if (guidanceUpdatePayload) {
        let guidanceBody: any = {};
        guidanceUpdatePayload.forEach((item) => {
          guidanceBody = {
            ...guidanceBody,
            [item.id]: item.prompts,
          } as Record<GuidanceKey, AgentPrompt[]>;
        });
        updateAgentGuidance({
          body: {
            assistantId,
            guidance: guidanceBody,
          },
        });
      }
    }
  };

  console.log('guidance ================>', { agentGuidance, newGuidance });
  return (
    <div className="agent-section-view">
      <div className="container left-panel guidance">
        {settingsResponse?.isLoading
          ? [...Array.from({ length: 6 })].map((_, idx) => (
              <Skeleton
                key={idx}
                animation="wave"
                variant="rounded"
                height={100}
                width={'80%'}
                style={{ borderRadius: 8 }}
              />
            ))
          : Object.entries(agentGuidance ?? {}).map(([key, val], idx) => {
              const assistantId = key as GuidanceAssistantId;
              return (
                <div className="guidance-container" key={`${key}-${idx}`}>
                  <div className="guidance-container-title">
                    <span className="guidance-container-title-left primary-font-semibold">
                      {AgentGuidanceKeyEnum[assistantId]}
                    </span>
                    {newGuidance?.[assistantId]?.length !== 0 && (
                      <Popup
                        ref={popupRef}
                        on={'click'}
                        trigger={
                          <div className="add-guidance-btn primary-font-semibold seller-font-size-medium">
                            <img src={SHARED_SVGS.AddCircleWhite} alt="" />
                            <span className="primpary-font-semibold add-guidance-btn-text">
                              Add Guidance for
                            </span>
                            <img src={SHARED_SVGS.ArrowDownWhite} alt="" />
                          </div>
                        }
                        position={['bottom left']}
                        arrow={false}
                        onOpen={() => popupRef.current?.open()}
                        onClose={() => popupRef.current?.close()}
                      >
                        <div className="add-guidance-list">
                          {newGuidance?.[assistantId]?.map((item, idx) => {
                            const icon = agentTaskToIconMap[item];
                            return (
                              <div
                                className="add-guidance-item primary-font-regular seller-font-size-regular"
                                key={idx}
                                onClick={() => {
                                  onAddNewGuidance(assistantId, item);
                                  popupRef.current?.close();
                                }}
                              >
                                <CustomSvg
                                  svg={icon}
                                  colors={{ fill: 'black' }}
                                />
                                <span className="add-guidance-item-text">
                                  {AGENT_TASK_DISPLAY[item]}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </Popup>
                    )}
                  </div>
                  {val?.map((item, index) => (
                    <GuidanceItem
                      {...item}
                      key={index}
                      assistantId={assistantId}
                      setExpanded={setExpanded}
                      updatePrompt={updatePrompt}
                      addNewPrompt={addNewPrompt}
                      deletePrompt={deletePrompt}
                      deleteGuidance={deleteGuidance}
                    />
                  ))}
                </div>
              );
            })}
      </div>
      <ChatPreview />
    </div>
  );
};
