import React, { useEffect, useState } from 'react';
import { GuidanceContent, useAgentSettings } from '../agent-settings';
import {
  AgentGuidanceEnum,
  GuidanceAudience,
  GuidancePrompt,
} from '@zonofi/seller-rtk-store';
import { GuidanceItem } from './guidance-item';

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

  useEffect(() => {
    getAgentSettings({ includeGuidance: true });
  }, []);

  useEffect(() => {
    if (settingsResponse?.isSuccess && settingsResponse?.data) {
      const expandedItems = guidance
        .filter(({ expanded }) => expanded)
        .map(({ id }) => id);
      const updatedGuidance = updateGuidanceData(
        settingsResponse?.data?.guidance || {},
        expandedItems
      );
      setGuidance(updatedGuidance);
    }
  }, [settingsResponse]);

  const setExpanded = (id: AgentGuidanceEnum) => {
    const updated = expandedSelectedGuidance(guidance, id);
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

  return (
    <div className="agent-guidance">
      <div className="container guidance">
        {guidance.map((item, index) => (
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
      <div className="container preview"></div>
    </div>
  );
};
