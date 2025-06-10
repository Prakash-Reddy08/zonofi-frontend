import React, { useEffect, useState } from 'react';
import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetAgentSettingsQuery,
  useUpdateAgentSettingsMutation,
} from '@zonofi/seller-rtk-store';
import { TaskItem } from '../task-item';

export const AgentSettings: React.FC = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchSettings, settingsResponse] = useLazyGetAgentSettingsQuery();
  const [updateSettings] = useUpdateAgentSettingsMutation();

  const [disableAllSwitch, setDisableAllSwitch] = useState(false);

  useEffect(() => {
    fetchSettings({ sellerWorkspaceId: workspaceId });
  }, [workspaceId]);

  useEffect(() => {
    if (settingsResponse?.isSuccess && settingsResponse?.data) {
      setDisableAllSwitch(!settingsResponse?.data?.isBotEnabled);
    }
  }, [settingsResponse]);

  const toogleSetting = () => {
    setDisableAllSwitch(!disableAllSwitch);
    updateSettings({
      sellerWorkspaceId: workspaceId,
      isBotEnabled: disableAllSwitch,
    })
      .unwrap()
      .then((response) => {
        setDisableAllSwitch(!response?.isBotEnabled);
      });
  };

  return (
    <div className="agent-settings">
      <TaskItem
        className="width-55"
        title={'Disable All Bot Responses'}
        description={
          'Turn off all automated replies from the AI Agent for every customer. Use this when you want to pause auto-replies from BOT and manage conversations manually.'
        }
        state={disableAllSwitch}
        toggleState={toogleSetting}
      />
    </div>
  );
};
