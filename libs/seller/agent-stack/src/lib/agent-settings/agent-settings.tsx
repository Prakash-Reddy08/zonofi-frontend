import React, { useEffect, useState } from 'react';
import { TaskItem } from '../task-item/task-item';
import { useAgentSettings } from './use-agent-settings';
import { BotSettings } from '../bot-settings/bot-settings';
import { SHARED_SVGS } from '@zonofi/shared';

interface AgentSettingsProps {
  showEnableDescription?: boolean;
}
export const AgentSettings: React.FC<AgentSettingsProps> = ({
  showEnableDescription = false,
}) => {
  const { getAgentSettings, updateAgentSettings, settingsResponse } =
    useAgentSettings();

  const [isBotEnabled, setIsBotEnabled] = useState(true);
  const [selectedTab, setSelectedTab] = useState<number>(0);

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
      {/* <div className="agent-settings-tabs">
        <span
          className="agent-settings-tabs-chip primary-font-regular"
          onClick={() => {
            setSelectedTab(0);
          }}
          style={{
            ...(selectedTab === 0
              ? { backgroundColor: '#CEEAF9', border: '1px solid #32a7e8' }
              : {}),
          }}
        >
          <img src={SHARED_SVGS.ZoeyZoaiBlack} alt="" width={20} height={20} />{' '}
          AI Agent Settings
        </span>
        <span
          className="agent-settings-tabs-chip primary-font-regular"
          onClick={() => {
            setSelectedTab(1);
          }}
          style={{
            ...(selectedTab === 1
              ? { backgroundColor: '#CEEAF9', border: '1px solid #32a7e8' }
              : {}),
          }}
        >
          <img src={SHARED_SVGS.ZotokBotIcon} alt="" width={20} height={20} />{' '}
          Bot Settings
        </span>
      </div> */}
      {selectedTab === 0 ? (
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
          state={isBotEnabled}
          toggleState={toogleSetting}
          showEnableDescription={showEnableDescription}
        />
      ) : (
        <BotSettings />
      )}
    </div>
  );
};
