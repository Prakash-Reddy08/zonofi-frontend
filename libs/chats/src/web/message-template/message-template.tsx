import React, { forwardRef, Ref } from 'react';
import { theme } from '@zonofi/common';
import Icon from 'react-native-easy-icon';
import {
  ChatSVGS,
  FileParams,
  MessageTemplateProps,
  MessageVariant,
  TemplateComponentsProps,
  chatStyles,
  useGetMessageData,
  useRenderComponent,
} from '../../common';
import { DocumentView } from './document-view';
import { Button } from '@mui/material';
import { ImageView } from './image-view';
import './message-template.scss';
import { ReplyView } from './reply-view';
import { MessageTag } from './message-tag';

const MessageTemplateView = forwardRef(
  (props: MessageTemplateProps, ref: Ref<HTMLDivElement>) => {
    const { envelope, scrollToItem = () => {} } = props;
    const {
      chat: { message: msgTheme },
    } = theme;

    const {
      variant,
      userName,
      userNameColor,
      seen,
      delivered,
      msgTime,
      buttons,
      template,
      isForwarded,
      repliedForMessage,
      tag,
    } = useGetMessageData(envelope);

    const renderedComponents = useRenderComponent(
      template,
      TemplateComponents(variant)
    );

    return (
      <div
        ref={ref}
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
        {repliedForMessage && (
          <ReplyView envelope={repliedForMessage} scrollToItem={scrollToItem} />
        )}
        <MessageTag text={tag} />
        {renderedComponents}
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
          {buttons?.map(
            (
              {
                text,
                onPress,
                color = theme.text.highlight,
                isLoading = false,
                disabled = false,
              },
              index
            ) => {
              return (
                <Button
                  variant="text"
                  key={index}
                  style={{
                    ...chatStyles.fontSemiBold14Highlight,
                    color: disabled ? theme.text.secondary : color,
                    cursor: disabled ? 'not-allowed' : 'pointer',
                  }}
                  onClick={onPress}
                  className="comms-font-size-regular"
                  disabled={disabled}
                >
                  {isLoading ? 'Please Wait...' : text}
                </Button>
              );
            }
          )}
        </div>
      </div>
    );
  }
);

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
  image: (templateName: string, text: string, file?: FileParams[]) => (
    <div>
      {text.length > 0 && (
        <div
          className={`message-header message-header-${variant} comms-font-size-regular`}
          style={theme.fontConfig.semiBold}
        >
          {text}
        </div>
      )}
      {file?.map(({ link, filename }, index) => (
        <ImageView
          key={index}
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
  document: (templateName: string, text: string, file?: FileParams[]) => (
    <div>
      {text.length > 0 && (
        <div
          className="message-header comms-font-size-medium"
          style={theme.fontConfig.semiBold}
        >
          {text}
        </div>
      )}
      {file?.map(({ link, filename }, index) => (
        <DocumentView
          key={index}
          link={link}
          filename={filename || templateName}
        />
      ))}
    </div>
  ),
});

export const MessageTemplate = React.memo(MessageTemplateView);
