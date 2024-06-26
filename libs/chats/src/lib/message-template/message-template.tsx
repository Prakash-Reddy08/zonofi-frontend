import React from 'react';
import sampleData from './message-data.json';
import './message-template.scss';
import '../styles/chat-styles.scss';
import { theme } from '@zonofi/common';
import { chatStyles } from '../styles';
import {
  TemplateComponentsProps,
  renderComponent,
  replacePlaceholders,
} from './message-template-common';
import { Avatar } from '../avatar';
import { ChatSVGS } from '../assets';
import Icon from 'react-native-easy-icon';
import { MessageEnvelope } from '../schema';
import { useGetMessageData } from '../hooks';

export const MessageTemplate: React.FC = () => {
  const envelope = sampleData as unknown as MessageEnvelope;
  const { message: msgTheme } = theme;
  const {
    variant,
    userId,
    userName,
    avatarVariant,
    userNameColor,
    components,
    seen,
    delivered,
    msgTime,
    buttons,
  } = useGetMessageData(envelope);
  return (
    <div className="chat-flexRowAlEnd">
      <Avatar
        id={userId}
        title={userName}
        variant={avatarVariant}
        size="mini"
      />
      <div
        className={`message-template ${variant}`}
        style={{ background: msgTheme.background[variant] }}
      >
        {variant === 'receiver' && (
          <div
            className="user-name comms-font-size-mini"
            style={{ ...chatStyles.fontSemiBold12, color: userNameColor }}
          >
            {userName}
          </div>
        )}
        {components.map((component) =>
          renderComponent(component, TemplateComponents)
        )}
        <span
          className="chat-flexRowAlCenter message-footer comms-font-size-mini"
          style={{ ...chatStyles.fontRegular10, color: theme.text.secondary }}
        >
          <ChatSVGS.Eye height={6} width={12} />
          {`${seen}/${delivered}`}
          <Icon
            name="dot-single"
            type="entypo"
            size={12}
            color={theme.text.secondary}
          />
          {msgTime}
        </span>
        {buttons.map((x) => {
          return (
            <div
              className="chat-flexRowAlCenterJcCenter action-button comms-font-size-regular"
              style={{
                ...chatStyles.fontSemiBold14,
                color: theme.text.highlight,
              }}
            >
              {x.text}
              {x.url && (
                <Icon
                  name="external-link"
                  type="feather"
                  size={14}
                  color={theme.text.highlight}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

const TemplateComponents: TemplateComponentsProps = {
  header: ({ text = '', parameters = [] }) => {
    const result = replacePlaceholders(text, parameters);
    return (
      <div
        className="message-header comms-font-size-regular"
        style={chatStyles.fontSemiBold14}
      >
        {result}
      </div>
    );
  },
  image: ({ parameters = [] }) => (
    <img
      className="template-image"
      src={parameters?.[0]}
      alt={parameters?.[1] || 'template'}
    />
  ),
  body: ({ text = '', parameters = [] }) => {
    const result = replacePlaceholders(text, parameters);

    const parseText = (): React.ReactNode[] => {
      const parts = result.split(/(\*.*?\*)/g);
      return parts.map((part, index) => {
        if (part.startsWith('*') && part.endsWith('*')) {
          return (
            <span key={index} style={theme.fontConfig.semiBold}>
              {part.slice(1, -1)}
            </span>
          );
        } else {
          return (
            <span key={index} style={theme.fontConfig.regular}>
              {part}
            </span>
          );
        }
      });
    };

    return (
      <div
        className="message-body comms-font-size-regular"
        style={chatStyles.fontRegular14}
      >
        {parseText()}
      </div>
    );
  },
};
