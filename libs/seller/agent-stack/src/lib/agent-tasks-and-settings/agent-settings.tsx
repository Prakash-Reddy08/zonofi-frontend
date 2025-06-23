import React, { useEffect, useState } from 'react';
import { TaskItem } from './task-item';
import { useAgentSettings } from './use-agent-settings';
import './task-and-settings.scss';

export const AgentSettings: React.FC = () => {
  const { getAgentSettings, updateAgentSettings, settingsResponse } =
    useAgentSettings();

  const [isBotEnabled, setIsBotEnabled] = useState(true);

  useEffect(() => {
    getAgentSettings({});
  }, []);

  useEffect(() => {
    if (settingsResponse?.isSuccess && settingsResponse?.data) {
      setIsBotEnabled(settingsResponse?.data?.isBotEnabled || true);
    }
  }, [settingsResponse]);

  const toogleSetting = () => {
    setIsBotEnabled(!isBotEnabled);
    updateAgentSettings({ isBotEnabled: !isBotEnabled });
  };

  return (
    <div className="agent-settings">
      <TaskItem
        className="width-55"
        title={'Disable All Bot Responses'}
        description={
          'Turn off all automated replies from the AI Agent for every customer. Use this when you want to pause auto-replies from BOT and manage conversations manually.'
        }
        state={!isBotEnabled}
        toggleState={toogleSetting}
      />
    </div>
  );
};
