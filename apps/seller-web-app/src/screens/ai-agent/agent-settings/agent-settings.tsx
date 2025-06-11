import React, { useEffect, useState } from 'react';
import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetAgentSettingsQuery,
  useUpdateAgentSettingsMutation,
} from '@zonofi/seller-rtk-store';
import { TaskItem } from '../task-item';
import { useAgentSettings } from '../agent-settings';

export const AgentSettings: React.FC = () => {
  const { getAgentSettings, updateAgentSettings, settingsResponse } =
    useAgentSettings();
  // const workspaceId = useAppSelector(getWorkspaceId);
  // const [fetchSettings, settingsResponse] = useLazyGetAgentSettingsQuery();
  // const [updateSettings] = useUpdateAgentSettingsMutation();

  const [isBotEnabled, setIsBotEnabled] = useState(false);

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
    updateAgentSettings({ isBotEnabled });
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
