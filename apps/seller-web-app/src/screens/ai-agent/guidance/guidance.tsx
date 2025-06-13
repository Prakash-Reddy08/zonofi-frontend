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
    updateAgentSettings,
    settingsResponse,
    updateGuidanceData,
    expandedSelectedGuidance,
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

  const updateGuidance = (key: AgentGuidanceEnum, data: GuidancePrompt[]) => {
    updateAgentSettings({ guidance: { [key]: data } });
  };

  const addNewPrompt = (key: AgentGuidanceEnum, prompt: GuidancePrompt) => {
    const currentGuidance = guidance.find(({ id }) => id === key);
    if (currentGuidance) {
      const prompts = [...currentGuidance.prompts];
      prompts.push(prompt);
      updateGuidance(key, prompts);
    }
  };

  const deletePrompt = (key: AgentGuidanceEnum, promptId: number) => {
    const currentGuidance = guidance.find(({ id }) => id === key);
    if (currentGuidance) {
      const prompts = currentGuidance.prompts.filter(
        (_, idx) => idx !== promptId
      );
      updateGuidance(key, prompts);
    }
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
