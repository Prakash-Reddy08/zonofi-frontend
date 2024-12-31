import React, { forwardRef, Ref } from 'react';
import { theme } from '@zonofi/common';
import Icon from 'react-native-easy-icon';
import {
  BannerTypeKeys,
  ChatSVGS,
  FileParams,
  MessageTemplateProps,
  MessageVariant,
  TemplateComponentsProps,
  chatStyles,
  useGetMessageData,
  useRenderComponent,
} from '@zonofi/chats-common';
import { DocumentView } from './document-view';
import { Button } from '@mui/material';
import { ImageView } from './image-view';
import './message-template.scss';
import { ReplyView } from './reply-view';
import { MessageTag } from './message-tag';
import { MessageBody } from './message-body';
import { Banner } from './banner';

const MessageTemplateView = forwardRef(
  (props: MessageTemplateProps, ref: Ref<HTMLDivElement>) => {
    const { envelope, scrollToItem = () => {}, customStyles } = props;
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
      actionButton,
      connectedThread,
      failedToSend,
      bannerData,
    } = useGetMessageData(envelope);


    const renderedComponents = useRenderComponent(
      template,
      bannerData,
      TemplateComponents(variant)
    );

    return (
      <div
        ref={ref}
        className={`message-template ${variant} ${
          connectedThread && 'have-reply'
        }`}
        style={{
          ...(customStyles || {}),
          background: failedToSend
            ? msgTheme.background.failure
            : msgTheme.background[variant],
        }}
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
        {actionButton && (
          <div
            className="wa-action comms-font-size-regular"
            onClick={actionButton?.onPress}
            style={
              actionButton?.color === 'green'
                ? { borderColor: '#6BBE4E', color: '#6BBE4E' }
                : { borderColor: '#4500ff', color: '#4500ff' }
            }
          >
            {actionButton?.text}
            <Icon
              {...(actionButton?.color === 'green'
                ? {
                    name: 'checkcircle',
                    type: 'antdesign',
                    color: '#6BBE4E',
                  }
                : {
                    name: 'paper-airplane',
                    type: 'octicon',
                    color: '#4500ff',
                  })}
              style={{ transform: 'translateY(1px)' }}
              size={14}
            />
          </div>
        )}
        {variant === 'sender' && failedToSend && (
          <div className="chat-flexRowAlCenter message-failure">
            <img src={ChatSVGS.WarningRed} className="message-failure-icon" />
            <span
              className="comms-font-size-small message-failure-text"
              style={theme.fontConfig.regular}
            >
              Failed to send
            </span>
          </div>
        )}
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
  body: (_: string, text: string) => <MessageBody text={text} />,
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
  banner: (type: string, text: string) => (
    <Banner type={type as BannerTypeKeys} timetoken={text} />
  ),
  button: (_x: string, _y: string) => null,
});

export const MessageTemplate = React.memo(MessageTemplateView);
