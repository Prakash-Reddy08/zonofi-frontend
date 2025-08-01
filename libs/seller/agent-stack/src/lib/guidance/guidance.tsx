import React, { useEffect, useRef, useState } from 'react';
import {
  GuidanceContent,
  AGENT_TASK_DISPLAY,
  useAgentSettings,
  AgentGuidance,
  assistantIdToTaskIdMap,
  AgentGuidanceKeyEnum,
} from '../agent-settings/use-agent-settings';
import {
  AgentGuidanceTaskEnum,
  AgentPrompt,
  GuidanceAssistantId,
} from '@zonofi/seller-rtk-store';
import { GuidanceItem } from './guidance-item';
import Popup from 'reactjs-popup';
import { SHARED_SVGS } from '@zonofi/shared';
import { PopupActions } from 'reactjs-popup/dist/types';
import { ChatPreview } from '../chat-preview/chat-preview';
import Skeleton from '@mui/material/Skeleton';

export const Guidance: React.FC = () => {
  const {
    getAgentGuidanceSettings,
    getAgentGuidanceSettingsResponse,
    settingsResponse,
    expandedSelectedGuidance,
    onUpdatePrompt,
    onAddPrompt,
    onDeletePrompt,
  } = useAgentSettings();

  const [agentGuidance, setAgentGuidance] = useState<AgentGuidance>([]);
  const [newGuidance, setNewGuidance] = useState<AgentGuidanceTaskEnum[]>([]);
  const popupRef = useRef<PopupActions>(null);

  useEffect(() => {
    // getAgentSettings({ includeGuidance: true });
    getAgentGuidanceSettings({});
  }, []);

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
          }
        })
        .filter((x) => x !== undefined);
      console.log('expanded items : ', guidanceItems);
      setAgentGuidance(guidanceItems as AgentGuidance);
      const guidanceEntires = Object.values(
        guidanceResponse?.map((x) => Object.keys(x.guidance))?.flatMap
      );
      console.log('expanded items guidanceEntires : ', guidanceEntires);
      setNewGuidance(guidanceEntires as AgentGuidanceTaskEnum[]);
    } else {
      setNewGuidance(Object.values(AgentGuidanceTaskEnum));
    }
  }, [getAgentGuidanceSettingsResponse]);

  const setExpanded = (id: AgentGuidanceTaskEnum, isAddNew?: boolean) => {
    const updated = expandedSelectedGuidance(agentGuidance, id, isAddNew);
    setAgentGuidance(updated);
  };

  const updatePrompt = (
    key: AgentGuidanceTaskEnum,
    promptId: number,
    promptKey: keyof AgentPrompt,
    value: string | boolean
  ) => {
    onUpdatePrompt(agentGuidance, key, promptId, promptKey, value);
  };

  const addNewPrompt = (key: AgentGuidanceTaskEnum, prompt: AgentPrompt) => {
    onAddPrompt(agentGuidance, key, prompt);
  };

  const deletePrompt = (key: AgentGuidanceTaskEnum, promptId: number) => {
    onDeletePrompt(agentGuidance, key, promptId);
  };

  const onAddNewGuidance = (key: AgentGuidanceTaskEnum) => {
    const newGuidance: GuidanceContent = {
      expanded: true,
      id: key,
      prompts: [],
      title: AGENT_TASK_DISPLAY[key],
    };
    const guidanceKey =
      Object.entries(assistantIdToTaskIdMap)?.find(([_, val]) =>
        val.includes(key)
      )?.[0] || '';
    const updatedGuidanceObj = agentGuidance?.map((guidance) => {
      if (Object.keys(guidance).includes(guidanceKey)) {
        return {
          ...guidance,
          [guidanceKey]: [
            ...guidance[guidanceKey as GuidanceAssistantId],
            newGuidance,
          ],
        };
      } else {
        return guidance;
      }
    });
    updatedGuidanceObj && setAgentGuidance(updatedGuidanceObj as AgentGuidance);
    setNewGuidance((prev) => prev.filter((x) => x !== key));
  };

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
                return guidanceItems?.map(([key, val], index) => (
                  <div
                    className="guidance-container"
                    key={`${key}-${idx}-${index}`}
                  >
                    <span className="guidance-container-title primary-font-semibold">
                      {AgentGuidanceKeyEnum[key as GuidanceAssistantId]}
                    </span>
                    {val.map((item) => (
                      <GuidanceItem
                        {...item}
                        key={index}
                        setExpanded={setExpanded}
                        updatePrompt={updatePrompt}
                        addNewPrompt={addNewPrompt}
                        deletePrompt={deletePrompt}
                      />
                    ))}
                  </div>
                ));
              } else {
                return [];
              }
            })}
        {newGuidance.length !== 0 && (
          <Popup
            ref={popupRef}
            on={'click'}
            trigger={
              <div className="add-guidance-btn primary-font-semibold seller-font-size-medium">
                <img src={SHARED_SVGS.IconPlus} alt="" />
                <span>Add Guidance for</span>
                <img src={SHARED_SVGS.ArrowDownWhite} alt="" />
              </div>
            }
            position={['bottom center', 'top center']}
            arrow={false}
            onOpen={() => popupRef.current?.open()}
            onClose={() => popupRef.current?.close()}
          >
            <div className="add-guidance-list">
              {newGuidance.map((item) => (
                <div
                  className="add-guidance-item primary-font-regular seller-font-size-regular"
                  onClick={() => {
                    onAddNewGuidance(item);
                    popupRef.current?.close();
                  }}
                >
                  {AGENT_TASK_DISPLAY[item]}
                </div>
              ))}
            </div>
          </Popup>
        )}
      </div>
      <ChatPreview />
    </div>
  );
};
