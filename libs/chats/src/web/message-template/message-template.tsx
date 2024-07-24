import React, { useRef, useState, useEffect } from 'react';
import './message-template.scss';
import { theme } from '@zonofi/common';
import { Avatar } from '../avatar';
import Icon from 'react-native-easy-icon';
import {
  AvatarVariant,
  ChatSVGS,
  FileParams,
  MessageTemplateProps,
  MessageVariant,
  TemplateComponentsProps,
  chatStyles,
  renderComponent,
  useGetCurrentChannelData,
  useGetMessageData,
} from '../../common';
import { DocumentView } from './document-view';
import { Button } from '@mui/material';
import { ImageView } from './image-view';
import { MessageActions } from '../message-actions';

const MessageTemplateView: React.FC<MessageTemplateProps> = ({ envelope }) => {
  const {
    chat: { message: msgTheme },
  } = theme;
  const ref = useRef<HTMLDivElement>(null);

  const { isApp } = useGetCurrentChannelData();

  const {
    deleted,
    variant,
    userId,
    userName,
    avatarVariant,
    userNameColor,
    seen,
    delivered,
    msgTime,
    buttons,
    template,
    isForwarded,
    isIssue,
    msgActions,
  } = useGetMessageData(envelope);

  if (deleted) return null;

  return (
    <div className={`chat-flexRowAlEnd template-root ${variant}`}>
      <div ref={ref} className="chat-flexRowAlEnd">
        {variant === 'receiver' && (
          <Avatar
            id={userId}
            title={userName}
            variant={avatarVariant as AvatarVariant}
            size="mini"
          />
        )}
        <div
          className={`message-template ${variant}`}
          style={{ background: msgTheme.background[variant] }}
        >
          {variant === 'receiver' && (
            <div
              className="user-name comms-font-size-small"
              style={{ ...chatStyles.fontSemiBold12, color: userNameColor }}
            >
              {userName}
            </div>
          )}
          {isForwarded && (
            <div
              className="forwarded-msg comms-font-size-small"
              style={chatStyles.fontRegular10SecondaryItalic}
            >
              <ChatSVGS.Forward
                height={16}
                width={16}
                color={theme.text.secondary}
              />
              Forwarded
            </div>
          )}
          {renderComponent(template, TemplateComponents(variant))}
          <span
            className="chat-flexRowAlCenter message-footer comms-font-size-mini"
            style={{
              ...chatStyles.fontRegular10Secondary,
              marginBottom: buttons.length > 0 ? 8 : 0,
            }}
          >
            {variant === 'sender' && (
              <>
                <ChatSVGS.Eye
                  height={6}
                  width={12}
                  color={theme.text.secondary}
                />
                {`${seen}/${delivered}`}
                <Icon
                  name="dot-single"
                  type="entypo"
                  size={12}
                  color={theme.text.secondary}
                />
              </>
            )}
            {msgTime}
          </span>
          <div className="button-container">
            {buttons?.map(({ text, onPress }, index) => {
              return (
                <Button
                  variant="text"
                  key={index}
                  style={chatStyles.fontSemiBold14Highlight}
                  onClick={onPress}
                  className="comms-font-size-regular"
                >
                  {text}
                </Button>
              );
            })}
          </div>
        </div>
      </div>
      {!isApp && !isIssue && (
        <MessageActions
          posX={ref.current?.clientWidth || 250}
          actions={msgActions}
          variant={variant}
        />
      )}
    </div>
  );
};

const TemplateComponents = (
  variant: MessageVariant
): TemplateComponentsProps => ({
  header: (_: string, text: string) => (
    <div
      className={`message-header message-header-${variant} comms-font-size-regular`}
      style={chatStyles.fontSemiBold14Primary}
    >
      {text}
    </div>
  ),
  imageHeader: (templateName: string, text: string, file?: FileParams[]) => (
    <div>
      <div
        className={`message-header message-header-${variant} comms-font-size-regular`}
        style={theme.fontConfig.semiBold}
      >
        {text}
      </div>
      {file?.map(({ link, filename }) => (
        <ImageView
          link={link}
          filename={filename}
          templateName={templateName}
        />
      ))}
    </div>
  ),
  image: (templateName: string, _: string, file?: FileParams[]) => (
    <div>
      {file?.map(({ link, filename }) => (
        <ImageView
          link={link}
          filename={filename}
          templateName={templateName}
        />
      ))}
    </div>
  ),
  body: (_: string, text: string) => {
    if (text.length === 0) return null;
    const parseText = (): React.ReactNode[] => {
      const parts = (text || '').split(/(\*.*?\*)/g);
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
        style={chatStyles.fontRegular14Primary}
      >
        {parseText()}
      </div>
    );
  },
  document: (templateName: string, _: string, file?: FileParams[]) => (
    <div>
      {file?.map(({ link, filename }) => (
        <DocumentView link={link} filename={filename || templateName} />
      ))}
    </div>
  ),
  documentHeader: (templateName: string, text: string, file?: FileParams[]) => (
    <div>
      <div
        className="message-header comms-font-size-medium"
        style={theme.fontConfig.semiBold}
      >
        {text}
      </div>
      {file?.map(({ link, filename }) => (
        <DocumentView link={link} filename={filename || templateName} />
      ))}
    </div>
  ),
});

export const MessageTemplate = React.memo(MessageTemplateView);
