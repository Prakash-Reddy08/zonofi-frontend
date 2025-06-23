import React, { useEffect, useRef, useState } from 'react';
import {
  GuidanceContent,
  TASK_DISPLAY,
  useAgentSettings,
} from '../agent-tasks-and-settings/use-agent-settings';
import {
  AgentGuidanceEnum,
  GuidanceAudience,
  GuidancePrompt,
} from '@zonofi/seller-rtk-store';
import { GuidanceItem } from './guidance-item';
import Popup from 'reactjs-popup';
import { SHARED_SVGS } from '@zonofi/shared';
import { PopupActions } from 'reactjs-popup/dist/types';
import Skeleton from '@mui/material/Skeleton';
import { ChatPreview } from '../chat-preview/chat-preview';
import './guidence.scss';

export const Guidance: React.FC = () => {
  const {
    getAgentSettings,
    settingsResponse,
    updateGuidanceData,
    expandedSelectedGuidance,
    onUpdatePrompt,
    onAddPrompt,
    onDeletePrompt,
  } = useAgentSettings();

  const [guidance, setGuidance] = useState<GuidanceContent[]>([]);
  const [newGuidance, setNewGuidance] = useState<AgentGuidanceEnum[]>([]);
  const popupRef = useRef<PopupActions>(null);

  useEffect(() => {
    getAgentSettings({ includeGuidance: true });
  }, []);

  useEffect(() => {
    if (settingsResponse?.isSuccess && settingsResponse?.data) {
      const expandedItems = guidance
        .filter(({ expanded }) => expanded)
        .map(({ id }) => id);
      const guidanceResponse = settingsResponse?.data?.guidance || {};
      const updatedGuidance = updateGuidanceData(
        guidanceResponse,
        expandedItems
      );
      const newGuidanceList = Object.values(AgentGuidanceEnum).filter(
        (x) => !Object.keys(guidanceResponse).includes(x)
      );
      setGuidance(updatedGuidance);
      setNewGuidance(newGuidanceList);
    } else if (settingsResponse.isError) {
      const newGuidanceList = Object.values(AgentGuidanceEnum);
      setNewGuidance(newGuidanceList);
    }
  }, [settingsResponse]);

  const setExpanded = (id: AgentGuidanceEnum, isAddNew?: boolean) => {
    const updated = expandedSelectedGuidance(guidance, id, isAddNew);
    setGuidance(updated);
  };

  const updatePrompt = (
    key: AgentGuidanceEnum,
    promptId: number,
    promptKey: keyof GuidancePrompt,
    value: string | boolean | GuidanceAudience
  ) => {
    onUpdatePrompt(guidance, key, promptId, promptKey, value);
  };

  const addNewPrompt = (key: AgentGuidanceEnum, prompt: GuidancePrompt) => {
    onAddPrompt(guidance, key, prompt);
  };

  const deletePrompt = (key: AgentGuidanceEnum, promptId: number) => {
    onDeletePrompt(guidance, key, promptId);
  };

  const onAddNewGuidance = (key: AgentGuidanceEnum) => {
    const newGuidance: GuidanceContent = {
      expanded: true,
      id: key,
      prompts: [],
      title: TASK_DISPLAY[key],
    };
    const temp = [...guidance, newGuidance];
    setGuidance(temp);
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
          : guidance.map((item, index) => (
              <GuidanceItem
                {...item}
                key={index}
                setExpanded={setExpanded}
                updatePrompt={updatePrompt}
                addNewPrompt={addNewPrompt}
                deletePrompt={deletePrompt}
              />
            ))}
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
                  {TASK_DISPLAY[item]}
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
