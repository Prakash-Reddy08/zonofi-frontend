import React from 'react';
import './message-bots-default-setting.scss';
import { ZoButton, ZoInputText } from '@zonofi/zo-components';
import { ALL_ROUTES, SHARED_SVGS } from '@zonofi/shared';
import { useNavigate } from 'react-router-dom';
import { MessageBotSettingContainer } from '../message-bot-setting-container';

export const MessageBotsDefaultSetting: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="message-bots-default-setting primary-font-regular">
      <div className="message-bots-default-setting-header">
        <div
          className="message-bots-default-setting-header-title"
          onClick={() => {
            navigate(ALL_ROUTES.MESSAGE_BOTS.path);
          }}
        >
          <img src={SHARED_SVGS.LeftArrowIcon} />
          <span className="primary-font-semibold seller-font-size-sub-heading">
            Bot Settings
          </span>
        </div>
        <div className="message-bots-default-setting-header-btns">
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
      <div className="message-bots-default-setting-body">
        <div className="message-bots-default-setting-body-container">
          <MessageBotSettingContainer
            title="Bot Name"
            description="What will be your bot name"
          >
            <ZoInputText
              name="bot-name"
              placeholder="Custom Bot"
              onBlur={() => {}}
              value={''}
            />
          </MessageBotSettingContainer>
          <MessageBotSettingContainer
            title="Start Bot Condition"
            description="Enter the text for your message in the language that you’ve selected."
          >
            <></>
          </MessageBotSettingContainer>
        </div>
      </div>
    </div>
  );
};
