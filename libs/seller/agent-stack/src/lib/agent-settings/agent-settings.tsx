import React, { useEffect, useState } from 'react';
import { TaskItem } from '../task-item/task-item';
import { useAgentSettings } from './use-agent-settings';

interface AgentSettingsProps {
  showEnableDescription?: boolean;
}
export const AgentSettings: React.FC<AgentSettingsProps> = ({
  showEnableDescription = false,
}) => {
  const { getAgentSettings, updateAgentSettings, settingsResponse } =
    useAgentSettings();

  const [isBotEnabled, setIsBotEnabled] = useState(true);

  useEffect(() => {
    getAgentSettings({});
  }, []);

  useEffect(() => {
    if (settingsResponse?.isSuccess && settingsResponse?.data) {
      setIsBotEnabled(settingsResponse?.data?.isBotEnabled);
    }
  }, [settingsResponse]);

  const toogleSetting = () => {
    setIsBotEnabled(!isBotEnabled);
    updateAgentSettings({ isBotEnabled: !isBotEnabled });
  };

  // const descriptionText = isBotEnabled
  //   ? 'Disable all automated replies. You’ll manage all customer conversations manually.'
  //   : 'Enable automated replies from the AI agent. The bot will respond to customers on your behalf.';

  return (
    <div className="agent-settings">
      {/* <TaskItem
        className="width-55"
        title={'Disable All Bot Responses'}
        description={
          'Turn off all automated replies from the AI Agent for every customer. Use this when you want to pause auto-replies from BOT and manage conversations manually.'
        }
        state={!isBotEnabled}
        toggleState={toogleSetting}
      /> */}
      <TaskItem
        className="width-55"
        title={'✅ Turn On Bot Responses'}
        titleOff={'❌ Turn Off Bot Responses'}
        description={
          'Enable automated replies from the AI agent. The bot will respond to customers on your behalf.'
        }
        descriptionOff={
          'Disable all automated replies. You’ll manage all customer conversations manually.'
        }
        state={!isBotEnabled}
        toggleState={toogleSetting}
        showEnableDescription={showEnableDescription}
      />
    </div>
  );
};
