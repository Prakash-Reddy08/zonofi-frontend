import { ZoSwitch } from '@zonofi/zo-components';
import React, { useEffect, useState } from 'react';
import './agent-settings.scss';
import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetAgentSettingsQuery,
  useUpdateAgentSettingsMutation,
} from '@zonofi/seller-rtk-store';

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
      <div className="agent-settings-item">
        <div className="agent-settings-content">
          <div className="primary-font-semibold seller-font-size-sub-heading">
            Disable All Bot Responses
          </div>
          <div className="primary-font-regular seller-font-size-medium">
            Turn off all automated replies from the AI Agent for every
            customer.Use this when you want to pause auto-replies from BOT and
            manage conversations manually.
          </div>
        </div>
        <ZoSwitch
          checked={disableAllSwitch}
          onClick={toogleSetting}
          color="#2ABB7F"
        />
      </div>
    </div>
  );
};
