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
  } = useAgentSettings();

  const [agentGuidance, setAgentGuidance] = useState<AgentGuidance>([]);
  const [newGuidance, setNewGuidance] = useState<GuidanceEntries[]>();
  const [isPopupOpen, setIsPopupOpen] = useState<
    GuidanceAssistantId | undefined
  >();

  const popupRef = useRef<HTMLDivElement | null>(null);
  const popupContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // getAgentSettings({ includeGuidance: true });
    getAgentGuidanceSettings({});
  }, []);

  // useEffect(() => {
  //   const handleClickOutside = (event: MouseEvent) => {
  //     if (
  //       popupRef.current &&
  //       !popupRef.current.contains(event.target as Node)
  //     ) {
  //       setIsPopupOpen(undefined);
  //     }
  //   };
  //   document.addEventListener('mousedown', handleClickOutside);
  //   return () => {
  //     document.removeEventListener('mousedown', handleClickOutside);
  //   };
  // }, [popupRef]);

  useEffect(() => {
    if (
      getAgentGuidanceSettingsResponse &&
      getAgentGuidanceSettingsResponse.isSuccess
    ) {
      const guidanceResponse = getAgentGuidanceSettingsResponse?.data || [];
      const guidanceItems = guidanceResponse
        .map((guidance) => {
          const expandedItems = Object.entries(guidance?.guidance)?.map(
            ([key, prompts]) => ({
              id: key as AgentGuidanceTaskEnum,
              title: AGENT_TASK_DISPLAY[key as AgentGuidanceTaskEnum] || key,
              prompts: prompts,
              expanded: false,
            })
          );
          if (guidance?.assistantId?.length !== 0) {
            return {
              [guidance.assistantId]: expandedItems,
            };
          } else {
            return undefined;
          }
        })
        .filter((x) => x !== undefined);
      console.log('expanded items : ', guidanceItems);
      setAgentGuidance(guidanceItems as AgentGuidance);
      const guidanceEntries = Object.entries(assistantIdToTaskIdMap)?.map(
        ([key, val]) => ({
          [key]: val?.filter(
            (x) =>
              !Object.keys(
                guidanceResponse?.find(
                  (item) => item && item?.assistantId === key
                )?.guidance || {}
              ).includes(x)
          ),
        })
      ) as GuidanceEntries[];
      console.log('expanded items guidanceEntires : ', guidanceEntries);
      setNewGuidance(guidanceEntries);
    } else {
      setNewGuidance(
        Object.entries(assistantIdToTaskIdMap)?.map(([key, val]) => ({
          [key]: val,
        })) as GuidanceEntries[]
      );
    }
  }, [getAgentGuidanceSettingsResponse]);

  useEffect(() => {
    if (updateAgentGuidanceResponse?.isSuccess) {
      getAgentGuidanceSettings({});
    }
  }, [updateAgentGuidanceResponse]);

  const setExpanded = (id: AgentGuidanceTaskEnum, isAddNew?: boolean) => {
    const updated = expandedSelectedGuidance(agentGuidance, id, isAddNew);
    setAgentGuidance(updated);
  };

  const updatePrompt = (
    assistantId: GuidanceAssistantId,
    key: AgentGuidanceTaskEnum,
    promptId: number,
    promptKey: keyof AgentPrompt,
    value: string | boolean
  ) => {
    onUpdatePrompt(assistantId, agentGuidance, key, promptId, promptKey, value);
  };

  const addNewPrompt = (
    assistantId: GuidanceAssistantId,
    key: AgentGuidanceTaskEnum,
    prompt: AgentPrompt
  ) => {
    onAddPrompt(
      assistantId,
      agentGuidance?.find((item) => Object.keys(item).includes(assistantId))?.[
        assistantId
      ] || [],
      key,
      prompt
    );
  };

  const deletePrompt = (
    assistantId: GuidanceAssistantId,
    key: AgentGuidanceTaskEnum,
    promptId: number
  ) => {
    onDeletePrompt(
      assistantId,
      agentGuidance?.find((item) => Object.keys(item).includes(assistantId))?.[
        assistantId
      ] || [],
      key,
      promptId
    );
  };

  const deleteGuidance = (
    assistantId: GuidanceAssistantId,
    key: AgentGuidanceTaskEnum
  ) => {
    onDeleteGuidance(assistantId, key, agentGuidance);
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
    const updatedGuidanceObj = agentGuidance?.map((guidance) => {
      if (Object.keys(guidance).includes(assistantId)) {
        return {
          [assistantId]: [...guidance[assistantId], newGuidance],
        };
      } else {
        return guidance;
      }
    });
    updatedGuidanceObj && setAgentGuidance(updatedGuidanceObj as AgentGuidance);
    const guidanceUpdatePayload = updatedGuidanceObj?.find((guidance) =>
      Object.keys(guidance).includes(assistantId)
    ) as Record<GuidanceAssistantId, GuidanceContent[]>;
    if (guidanceUpdatePayload) {
      let guidanceBody: any = {};
      guidanceUpdatePayload[assistantId].forEach((item) => {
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
      setNewGuidance((prev) =>
        prev?.map((x) => {
          const keyToRemoveFrom = x[assistantId];
          if (Object.keys(x).includes(assistantId)) {
            return {
              [assistantId]: keyToRemoveFrom?.filter((y) => y !== key),
            } as GuidanceEntries;
          } else {
            return x as GuidanceEntries;
          }
        })
      );
      setIsPopupOpen(undefined);
    }
  };

  useEffect(() => {
    if (newGuidance) {
      console.log('newGuidance : ', newGuidance, isPopupOpen);
    }
  }, [newGuidance, isPopupOpen]);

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
          : agentGuidance.map((item, idx) => {
              if (item) {
                const guidanceItems = Object.entries(item) as [
                  GuidanceAssistantId,
                  GuidanceContent[]
                ][];
                return guidanceItems?.map(([key, val], index) => {
                  console.log(
                    'newGuidance disabled : ',
                    (
                      newGuidance?.find((gItem) =>
                        Object.keys(gItem).includes(key)
                      )?.[key] || []
                    )?.length < 1
                  );
                  console.log(
                    'newGuidanceCondition for popup : ',
                    key,
                    newGuidance?.find((gItem) =>
                      Object.keys(gItem).includes(key)
                    )
                  );
                  return (
                    <div
                      className="guidance-container"
                      key={`${key}-${idx}-${index}`}
                    >
                      <div className="guidance-container-title">
                        <span className="guidance-container-title-left primary-font-semibold">
                          {AgentGuidanceKeyEnum[key as GuidanceAssistantId]}
                        </span>
                        {newGuidance?.length !== 0 && (
                          <div
                            className="guidance-container-title-right"
                            ref={popupRef}
                          >
                            <div
                              ref={popupContainerRef}
                              className="add-guidance-btn primary-font-semibold seller-font-size-medium"
                              onClick={() => setIsPopupOpen(key)}
                            >
                              <img src={SHARED_SVGS.AddCircleWhite} alt="" />
                              <span className="primpary-font-semibold add-guidance-btn-text">
                                Add Guidance for
                              </span>
                              <img src={SHARED_SVGS.ArrowDownWhite} alt="" />
                            </div>
                            {isPopupOpen === key && (
                              <div
                                className="add-guidance-list"
                                style={{
                                  top:
                                    popupContainerRef?.current?.getBoundingClientRect()
                                      ?.height || '32px',
                                  right: 0,
                                }}
                              >
                                {newGuidance &&
                                  newGuidance
                                    .find((gItem) =>
                                      Object.keys(gItem).includes(key)
                                    )
                                    ?.[key]?.map((it, idx) => {
                                      const icon = agentTaskToIconMap[it];
                                      return (
                                        <div
                                          className="add-guidance-item primary-font-regular seller-font-size-regular"
                                          key={`${it}-${idx}`}
                                          onClick={() => {
                                            onAddNewGuidance(key, it);
                                          }}
                                        >
                                          <CustomSvg
                                            svg={icon}
                                            colors={{ fill: 'black' }}
                                          />
                                          <span className="add-guidance-item-text">
                                            {AGENT_TASK_DISPLAY[it]}
                                          </span>
                                        </div>
                                      );
                                    })}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                      {val.map((item) => (
                        <GuidanceItem
                          {...item}
                          key={index}
                          assistantId={key}
                          setExpanded={setExpanded}
                          updatePrompt={updatePrompt}
                          addNewPrompt={addNewPrompt}
                          deletePrompt={deletePrompt}
                          deleteGuidance={deleteGuidance}
                        />
                      ))}
                    </div>
                  );
                });
              } else {
                return [];
              }
            })}
      </div>
      <ChatPreview />
    </div>
  );
};
