import React, { useEffect, useState } from 'react';
import { GuidanceContent, useAgentSettings } from '../agent-settings';
import { AgentGuidance, AgentGuidanceEnum } from '@zonofi/seller-rtk-store';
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

  return (
    <div className="agent-guidance">
      <div className="container guidance">
        {guidance.map((item, index) => (
          <GuidanceItem {...item} key={index} setExpanded={setExpanded} />
        ))}
      </div>
      <div className="container preview"></div>
    </div>
  );
};
