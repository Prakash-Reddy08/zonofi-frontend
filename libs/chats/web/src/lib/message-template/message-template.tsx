import React, { forwardRef, Ref } from 'react';
import { theme } from '@zonofi/common';
import Icon from 'react-native-easy-icon';
import {
  BannerTypeKeys,
  ChatSVGS,
  FileParams,
  MessageTemplateProps,
  MessageVariant,
  OrderSubTag,
  PaymentSubTag,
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
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { MessageTagPopover } from './message-tag-popover';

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
      messageTag,
    } = useGetMessageData(envelope);

    const renderedComponents = useRenderComponent(
      template,
      bannerData,
      TemplateComponents(variant)
    );

    envelope?.message?.text === 'hi' &&
      console.log(envelope, 'this is the message envelope');

    return (
      <div
        ref={ref}
        className={`message-template ${variant} ${envelope?.message?.type} ${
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
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div
              className="user-name comms-font-size-small"
              style={{ ...chatStyles.fontSemiBold12, color: userNameColor }}
            >
              {userName}
            </div>
            {messageTag?.tag && (
              <>
                <div
                  style={{
                    height: 10,
                    width: 1,
                    backgroundColor: theme.text.secondary,
                    margin: '0 4px',
                opacity: 0.5,
              }}
            />
                <MessageTagNew tagKey={messageTag?.tag} />
                {messageTag?.sub_tag && (
                  <MessageTagNew tagKey={messageTag?.sub_tag} />
                )}
                <MessageTagPopover
              trigger={
                <div
                  style={{
                    borderRadius: 4,
                    // backgroundColor: '',
                    padding: 4,
                    display: 'flex',
                    alignItems: 'center',
                    marginLeft: 4,
                    cursor: 'pointer',
                    // display: 'none'
                  }}
                >
                  <img
                    src={SHARED_SVGS.EditPencilIcon}
                    style={{ width: 10, height: 10 }}
                  />
                </div>
              }
              content={
                <div style={{ width: 250 }}>
                  <div className="header">
                    <h3>Tags</h3>
                    <a href="#" className="remove-all">
                      Remove All
                    </a>
                  </div>
                  <div className="info-box">
                    Well done! 🎉 Apply tags to quickly find the messages that
                    are important to you.
                  </div>
                  <div className="tag-list">
                    <div className="tag-item">
                      <div className="checkbox checked"></div>
                      <img
                        src={SHARED_SVGS.TagBlackIcon}
                        style={{ width: 16, height: 16 }}
                        className="tag-icon"
                      />
                      <span className="tag-name">Personal</span>
                    </div>
                    <div className="tag-item">
                      <div className="checkbox"></div>
                      <img
                        src={SHARED_SVGS.TagBlackIcon}
                        style={{ width: 16, height: 16 }}
                        className="tag-icon"
                      />
                      <span className="tag-name">Business</span>
                    </div>
                    <div className="tag-item">
                      <div className="checkbox checked"></div>
                      <img
                        src={SHARED_SVGS.TagBlackIcon}
                        style={{ width: 16, height: 16 }}
                        className="tag-icon"
                      />
                      <span className="tag-name">Invoice</span>
                    </div>
                    <div className="tag-item">
                      <div className="checkbox"></div>
                      <img
                        src={SHARED_SVGS.TagBlackIcon}
                        style={{ width: 16, height: 16 }}
                        className="tag-icon"
                      />
                      <span className="tag-name">Payment</span>
                    </div>
                    <div className="tag-item">
                      <div className="checkbox"></div>
                      <img
                        src={SHARED_SVGS.TagBlackIcon}
                        style={{ width: 16, height: 16 }}
                        className="tag-icon"
                      />
                      <span className="tag-name">Dispatch</span>
                    </div>
                  </div>
                  <div className="footer">
                    <a href="#">+ Add</a>
                    <a href="#">Manage</a>
                  </div>
                </div>
                  }
                  position="bottom"
                />
              </>
            )}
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
          {variant === 'receiver' && envelope?.message?.type === 'text' && (
            <>
              {' '}
              <div
                style={{
                  height: 10,
                  width: 1,
                  backgroundColor: theme.text.secondary,
                  margin: '0 4px',
                  opacity: 0.5,
                }}
              />
              <WhatssappAccountTag
                displayName={
                  envelope?.message?.waConfig?.displayName ||
                  envelope?.message?.waConfig?.whatsappPhoneNo
                }
              />
            </>
          )}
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

const tagDataMap = {
  business: {
    backgroundColor: '#8C8C8C',
    displayText: 'Business',
  },
  personal: {
    backgroundColor: '#8C8C8C',
    displayText: 'Personal',
  },
  urgent: {
    backgroundColor: '#8C8C8C',
    displayText: 'Urgent',
  },
  order: {
    backgroundColor: '#DD360C',
    displayText: 'Order',
  },
  payment: {
    backgroundColor: '#2ABB7F',
    displayText: 'Payment',
  },
};

const MessageTagNew: React.FC<any> = ({ tagKey }) => {
  const { theme } = React.useContext(ThemeContext);

  if (!tagKey) return null;

  const isOrderTag = Object.values(OrderSubTag).includes(tagKey as OrderSubTag);
  const isPaymentTag = Object.values(PaymentSubTag).includes(
    tagKey as PaymentSubTag
  );

  //@ts-ignore
  const tagData = tagDataMap[tagKey];
  const displayText = isOrderTag
    ? 'Order'
    : isPaymentTag
    ? 'Payment'
    : tagData?.displayText || 'Unknown';
  const backgroundColor = isOrderTag
    ? '#DD360C'
    : isPaymentTag
    ? '#2ABB7F'
    : tagData?.backgroundColor || '#8C8C8C';

  return (
    <div
      style={{
        backgroundColor: backgroundColor,
        color: 'white',
        ...theme.fontConfig.semiBold,
        padding: '2px 4px',
        gap: 2,
        borderRadius: 4,
        display: 'flex',
        alignItems: 'center',
        marginLeft: 4,
      }}
      className="comms-font-size-mini thread-tag"
    >
      <img src={SHARED_SVGS.TagWhiteIcon} style={{ width: 10, height: 10 }} />
      <span>{displayText}</span>
      <SHARED_SVGS.CloseCross style={{ width: 8, height: 8, marginRight: 4 }} />
    </div>
  );
};

const WhatssappAccountTag: React.FC<any> = ({ displayName }) => {
  const { theme } = React.useContext(ThemeContext);

  const capitalizeWords = (str: string) => {
    return str
      ?.split(' ')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
  };

  return (
    <div
      style={{
        color: '#595959',
        ...theme.fontConfig.regular,
        fontSize: 16,
        padding: '2px 4px',
        gap: 2,
        borderRadius: 4,
        display: 'flex',
        alignItems: 'center',
        maxWidth: 150,
        marginLeft: 4,
      }}
      className="comms-font-size-mini thread-tag"
    >
      <img src={SHARED_SVGS.LeftDown} style={{ width: 10, height: 10 }} />
      <span
        style={{
          textOverflow: 'ellipsis',
          overflow: 'hidden',
          whiteSpace: 'nowrap',
        }}
      >
        {' '}
        {capitalizeWords(displayName)}
      </span>
    </div>
  );
};
