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

  const [botSettingAction, setBotSettingAction] = useState<{
    bot: boolean;
    autoResponse: boolean;
  }>({
    bot: true,
    autoResponse: true,
  });

  const [isBotEnabled, setIsBotEnabled] = useState(true);
  const [selectedTab, setSelectedTab] = useState<number>(0);

  useEffect(() => {
    getAgentSettings({});
  }, []);

  console.log(settingsResponse, 'return the setting Response');
  console.log();

  useEffect(() => {
    if (settingsResponse?.isSuccess && settingsResponse?.data) {
      setBotSettingAction((prev) => ({
        bot: settingsResponse?.data?.isBotEnabled ?? true,
        autoResponse: settingsResponse?.data?.muteOutOfScopeResponse ?? true,
      }));
    }
  }, [settingsResponse]);

  const toogleSetting = () => {
    setBotSettingAction((prev) => ({
      ...prev,
      bot: !botSettingAction?.bot,
    }));
    updateAgentSettings({ isBotEnabled: !botSettingAction?.bot });
  };

  const toggleAutoSetting = () => {
    setBotSettingAction((prev) => ({
      ...prev,
      autoResponse: !botSettingAction?.autoResponse,
    }));
    updateAgentSettings({
      muteOutOfScopeResponse: !botSettingAction?.autoResponse,
    });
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
        <>
          <TaskItem
            className="width-55"
            title={'Enable all bot replies'}
            description={
              'Use this toggle to turn automated replies from the AI Agent / Bot ON or OFF for all customers. Switch it OFF to pause bot responses and manage conversations manually.'
            }
            state={botSettingAction?.bot}
            toggleState={toogleSetting}
            showEnableDescription={false}
          />
          <TaskItem
            className="width-55"
            title={'Mute Auto-Response for Out-of-Scope Messages'}
            description={
              'The Ai agent is designed to respond to the all kind of messages. For out of scope messages it is not designed for the question the user is asking, in that case enabling the agent will mutes itself then the seller or your team respond to the user manually.'
            }
            extraInfo="If you’re using a Co-exist WABA account, the bot can read and respond to WhatsApp messages while the AI Agent cannot. However, with a Cloud API WABA account, both the AI Agent and bot can read and respond to WhatsApp messages."
            state={botSettingAction?.autoResponse}
            toggleState={toggleAutoSetting}
            showEnableDescription={false}
          />
        </>
      ) : (
        <BotSettings />
      )}
    </div>
  );
};
