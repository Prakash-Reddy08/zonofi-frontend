import React from 'react';
import './message-bots-welcome-setting.scss';
import { ZoButton, ZoInputText, ZoInputTextArea } from '@zonofi/zo-components';
import { ALL_ROUTES, SHARED_SVGS } from '@zonofi/shared';
import { useNavigate } from 'react-router-dom';
import { MessageBotSettingContainer } from '../message-bot-setting-container';

export const MessageBotsWelcomeSetting: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="message-bots-welcome-setting primary-font-regular">
      <div className="message-bots-welcome-setting-header">
        <div
          className="message-bots-welcome-setting-header-title"
          onClick={() => {
            navigate(ALL_ROUTES.MESSAGE_BOTS.path);
          }}
        >
          <img src={SHARED_SVGS.LeftArrowIcon} />
          <span className="primary-font-semibold seller-font-size-sub-heading">
            Welcome Bot Settings
          </span>
        </div>
        <div className="message-bots-welcome-setting-header-btns">
          <ZoButton
            onClick={() => {
              navigate(ALL_ROUTES.MESSAGE_BOTS.path);
            }}
            label={'Cancel'}
            variant="secondary"
          />
          <ZoButton onClick={() => {}} label={'Save'} />
        </div>
      </div>
      <div className="message-bots-welcome-setting-body">
        <div className="message-bots-welcome-setting-body-container">
          <MessageBotSettingContainer
            title="Bot Name"
            description="What will be your bot name"
          >
            <ZoInputText
              name="bot-name"
              placeholder="Welcome Bot"
              onBlur={() => {}}
              value={'Welcome Bot'}
              disabled={true}
            />
          </MessageBotSettingContainer>

          <MessageBotSettingContainer
            title="Message"
            description="Enter the text for your message in the language that you’ve selected."
          >
            <ZoInputTextArea
              onChange={() => {}}
              placeholder={`Hey\nYou are now connected to Zotok`}
            />
          </MessageBotSettingContainer>
          <MessageBotSettingContainer
            title="Menu"
            description="Create buttons that let customers respond to your message or take action."
          >
            <></>
          </MessageBotSettingContainer>
        </div>
      </div>
    </div>
  );
};
