import React, { forwardRef, Ref, useState } from 'react';
import {
  ChatActionType,
  TemplateButtonTypeEnum,
  theme,
  useRenderTemplateUi,
} from '@zonofi/common';
import Icon from 'react-native-easy-icon';
import {
  ChatSVGS,
  MessageTemplateProps,
  chatStyles,
  useGetMessageData,
  MessageTagData,
  isOrderSubTag,
  isPaymentSubTag,
  isSupportSubTag,
  getMessageTagColor,
  useGetTagActions,
} from '@zonofi/chats-common';
import { Button } from '@mui/material';
import './message-template.scss';
import { ReplyView } from './reply-view';
import { CustomSvg, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import {
  dispatch,
  getChatActionDrawer,
  getCurrentChannel,
  GroupSubTypeEnum,
  updateChatActionDrawer,
  updateSelectedCustomerDetails,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ApplyTagPopover } from './apply-tag/apply-tag-popover';
import { ChevronRight } from 'lucide-react';
import { MessageLabel } from './message-label';
import { MessageTag } from './message-tag';
import { camelCase, startCase } from 'lodash';
import { ActionsOptionsPopover } from './actions-options-popover';
import LaunchIcon from '@mui/icons-material/Launch';
import ReplyIcon from '@mui/icons-material/Reply';
import ListIcon from '@mui/icons-material/List';
import { TemplateComponents } from './template-components';
import { useLocation } from 'react-router-dom';
import { ALL_ROUTES } from '@zonofi/shared';
import { InternalNoteLabel } from './internal-note-label';
import { ZoButton } from '@zonofi/zo-components';

const MessageTemplateView = forwardRef(
  (props: MessageTemplateProps, ref: Ref<HTMLDivElement>) => {
    const {
      envelope,
      scrollToItem = () => {},
      customStyles,
      key = '',
      showGroupMessages = false,
      scrollToItemGroupMessage = () => {},
    } = props;
    const {
      chat: { message: msgTheme },
    } = theme;

    const currentChannel = useAppSelector(getCurrentChannel);

    const {
      variant,
      userName,
      userNameColor,
      msgTime,
      buttons,
      template,
      isForwarded,
      repliedForMessage,
      label,
      msgId,
      actionButton,
      connectedThread,
      failedToSend,
      bannerData,
      messageTag,
      waConfigName,
      waGroup,
      handleGetWaGroupMessages,
      repliedForMessageData,
      tagValue,
      subTagValue,
      channelId,
      msgType,
      timetoken,
      generateFileUrlPayload,
      text,
      customerId,
      isInternalNote,
      chnType,
      locationData,
      contactData,
    } = useGetMessageData(envelope);

    const renderedComponents = useRenderTemplateUi({
      messageId: msgId,
      template,
      bannerData,
      templateUI: TemplateComponents(variant, userName),
      msgType,
      generateFileUrlPayload,
      locationData,
      contactData,
    });

    const chatActionDrawer = useAppSelector(getChatActionDrawer);

    const [selectedTag, setSelectedTag] = useState<MessageTagData | null>(
      () => {
        if (!envelope?.actions?.tags) {
          return { tag: 'business', sub_tag: 'unknown' }; // Default fallback
        }

        // Extract the latest tag by sorting based on `actionTimetoken`
        const latestTagEntry = Object.entries(envelope.actions.tags)
          .map(([key, actions]) => ({
            key,
            latestTimetoken: Math.max(
              ...actions.map((action) => Number(action.actionTimetoken))
            ),
          }))
          .sort((a, b) => b.latestTimetoken - a.latestTimetoken)[0]; // Get the highest timetoken

        if (!latestTagEntry) {
          return { tag: 'business', sub_tag: 'unknown' }; // Fallback if no valid entry is found
        }

        try {
          return JSON.parse(latestTagEntry.key) as MessageTagData;
        } catch (error) {
          console.warn('Error parsing tag key:', latestTagEntry.key, error);
          return { tag: 'business', sub_tag: 'unknown' }; // Fallback on parse error
        }
      }
    ); // Default fallback;

    const isOrderTag = isOrderSubTag(subTagValue || '');
    const isPaymentTag = isPaymentSubTag(subTagValue || '');
    const isSupportTag = isSupportSubTag(subTagValue || '');
    const displayText = startCase(camelCase(tagValue || ''));
    const pathName = useLocation().pathname;
    const isGroupThread = pathName === ALL_ROUTES.THREAD_GROUPS_ROUTE.path;
    const tagActions = useGetTagActions({
      channelId: channelId || '',
      tagType: isOrderTag ? 'order' : isPaymentTag ? 'payment' : '',
      actionEvents: {
        createOrder: () => {
          dispatch(
            updateChatActionDrawer({
              open: isGroupThread
                ? currentChannel?.channelSubType === GroupSubTypeEnum.CUST &&
                  currentChannel?.customerId
                  ? true
                  : false
                : true,
              openCustomerSelectionDrawer: isGroupThread
                ? currentChannel?.channelSubType === GroupSubTypeEnum.CUST &&
                  currentChannel?.customerId
                  ? false
                  : true
                : false,
              type: ChatActionType.CREATE_ORDER,
              customerId: isGroupThread
                ? currentChannel?.channelSubType === GroupSubTypeEnum.CUST &&
                  currentChannel?.customerId
                  ? currentChannel?.customerId
                  : ''
                : customerId,
              generateFileUrlPayload: generateFileUrlPayload?.('image'),
              orderText: text,
            })
          );
          if (currentChannel?.channelSubType === GroupSubTypeEnum.CUST) {
            dispatch(
              updateSelectedCustomerDetails({
                id: currentChannel?.customerId || '',
                name: currentChannel?.customerName || '',
              })
            );
          }
          console.log('Create Order clicked from tag actions');
        },
        createCustomer: () => {
          dispatch(
            updateChatActionDrawer({
              open: true,
              type: ChatActionType.CREATE_CUSTOMER,
              messageText: envelope.message.text,
              generateFileUrlPayload: generateFileUrlPayload?.('image'),
            })
          );
        },
        dispatch: () => {
          dispatch(
            updateChatActionDrawer({
              open: true,
              type: ChatActionType.CREATE_DISPATCH_NOTES,
              customerId:
                currentChannel?.channelSubType === GroupSubTypeEnum.CUST &&
                currentChannel?.customerId
                  ? currentChannel?.customerId
                  : customerId,
              generateFileUrlPayload: generateFileUrlPayload?.('image'),
              openCustomerSelectionDrawer: isGroupThread
                ? currentChannel?.channelSubType === GroupSubTypeEnum.CUST &&
                  currentChannel?.customerId
                  ? false
                  : true
                : false,
            })
          );
        },
        uploadPayment: () => {
          I;
          dispatch(
            updateChatActionDrawer({
              open: true,
              type: ChatActionType.UPLOAD_PAYMENT,
              customerId:
                currentChannel?.channelSubType === GroupSubTypeEnum.CUST &&
                currentChannel?.customerId
                  ? currentChannel?.customerId
                  : customerId,
              generateFileUrlPayload: generateFileUrlPayload?.('image'),
              openCustomerSelectionDrawer: isGroupThread
                ? currentChannel?.channelSubType === GroupSubTypeEnum.CUST &&
                  currentChannel?.customerId
                  ? false
                  : true
                : false,
            })
          );
        },
      },
    });

    const whatsappPhoneNo = envelope?.message?.waConfig?.whatsappPhoneNo;

    if (isGroupThread && isInternalNote) {
      return null;
    }

    return (
      <div
        ref={ref}
        className={`message-template ${variant} ${msgType} ${
          connectedThread ? 'have-reply' : ''
        }  `}
        style={{
          ...(messageTag?.sub_tag !== 'null' &&
          messageTag?.sub_tag &&
          !isSupportTag
            ? {
                border: '1px solid #132C45',
                padding: 0,
                borderRadius: '6px 6px 6px 6px',
              }
            : {}),
          ...(customStyles || {}),
          background: isInternalNote
            ? msgTheme.background.internalNote
            : failedToSend
              ? msgTheme.background.failure
              : msgTheme.background[variant],
        }}
      >
        {variant === 'receiver' && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              paddingInline: '4px',
              paddingTop: '6px',
            }}
          >
            {envelope?.uuid !== 'group-message' && (
              <div
                className="user-name comms-font-size-small"
                style={{ ...chatStyles.fontSemiBold12, color: userNameColor }}
              >
                {userName}
              </div>
            )}
            {envelope?.uuid === 'group-message' && (
              <div
                className="user-name comms-font-size-small"
                style={{
                  ...chatStyles.fontSemiBold12,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  width: '100%',
                }}
              >
                <div
                  style={{ color: userNameColor }}
                  className="comms-font-size-small"
                >
                  {userName}
                </div>
                {envelope?.uuid === 'group-message' ? (
                  <div
                    className="user-name-number comms-font-size-mini"
                    style={{ color: '#B0B0B0' }}
                  >
                    {`+${whatsappPhoneNo?.slice(0, 2)} ${whatsappPhoneNo?.slice(
                      2
                    )}`}
                  </div>
                ) : null}
              </div>
            )}
            {Boolean(messageTag?.tag) &&
              (messageTag?.tag !== 'personal' ||
                messageTag?.sub_tag !== 'null') &&
              envelope?.uuid !== 'group-message' && (
                <div
                  style={{
                    height: 10,
                    width: 1,
                    backgroundColor: theme.text.secondary,
                    margin: '0 4px',
                    opacity: 0.5,
                  }}
                />
              )}
            <div className="message-tags primary-font-semibold">
              <ApplyTagPopover
                envelope={envelope}
                selectedTag={selectedTag}
                setSelectedTag={setSelectedTag}
                trigger={
                  <div
                    style={{
                      backgroundColor: getMessageTagColor(subTagValue ?? ''),
                      color: 'white',
                      padding: '2px 4px',
                      gap: 2,
                      borderRadius: 4,
                      marginLeft: 4,
                      display: 'flex',
                      alignItems: 'center',
                      cursor: 'pointer',
                    }}
                    className="comms-font-size-mini thread-tag"
                  >
                    <img
                      src={SHARED_SVGS.TagWhiteIcon}
                      style={{ width: 10, height: 10 }}
                      alt=""
                    />
                    <span>
                      {displayText === '' ? 'Add Tag' : `${subTagValue}`}
                    </span>
                  </div>
                }
              />
              {/* {subTagValue && <MessageTag tagKey={subTagValue} />} */}
            </div>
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
        {(repliedForMessage || repliedForMessageData) && (
          <ReplyView
            envelope={repliedForMessage}
            replyData={repliedForMessageData}
            scrollToItem={scrollToItem}
            key={key}
            msgId={msgId}
            showGroupMessages={showGroupMessages}
          />
        )}
        <MessageLabel text={label} />
        {isInternalNote && <InternalNoteLabel />}
        {renderedComponents}
        <span
          className="chat-flexRowAlCenter message-footer comms-font-size-mini"
          style={{
            ...chatStyles.fontRegular10Secondary,
            marginBottom: buttons.length > 0 ? 8 : 0,
            lineHeight: '16px',
          }}
        >
          {msgTime}
          {envelope?.message?.waConfig?.whatsappPhoneNo &&
            envelope?.message?.type === 'text' && (
              <>
                <div
                  style={{
                    height: 10,
                    width: 1,
                    backgroundColor: theme.text.secondary,
                    margin: '0 8px',
                    opacity: 0.5,
                  }}
                />
                <WhatssappAccountTag displayName={waConfigName} />
              </>
            )}
        </span>
        <div className="button-container">
          {buttons?.map(
            (
              {
                text,
                color,
                isLoading = false,
                disabled = false,
                navigateTo,
                type,
              },
              index
            ) => {
              return (
                <Button
                  variant="text"
                  key={index}
                  style={{
                    color: disabled ? theme.text.secondary : color,
                  }}
                  onClick={() => {
                    if (navigateTo) window.open(navigateTo, '_target');
                  }}
                  className={`template-button comms-font-size-regular primary-font-semibold ${
                    disabled ? 'disabled' : ''
                  }`}
                  disabled={disabled}
                  startIcon={
                    type === TemplateButtonTypeEnum.QUICK_REPLY ? (
                      <ReplyIcon fontSize="small" />
                    ) : type === TemplateButtonTypeEnum.URL ? (
                      <LaunchIcon fontSize="small" />
                    ) : type === TemplateButtonTypeEnum.INTERACTIVE ? (
                      <ListIcon fontSize="small" />
                    ) : null
                  }
                >
                  {isLoading ? 'Please Wait...' : text}
                </Button>
              );
            }
          )}
        </div>
        {messageTag?.tag &&
          messageTag?.sub_tag !== 'null' &&
          messageTag?.sub_tag &&
          !isSupportTag && (
            <span className="message-template-tag-action">
              {tagActions.quick.map(({ icon, title, onPress }) => (
                <ActionButtonOnMessage
                  icon={
                    typeof (ChatSVGS as any)?.[icon] === 'string' ? (
                      <img
                        src={(ChatSVGS as any)?.[icon] || ''}
                        style={{ width: 10, height: 10, marginRight: 4 }}
                        alt=""
                      />
                    ) : (
                      <CustomSvg
                        svg={(ChatSVGS as any)?.[icon]}
                        height={14}
                        width={14}
                        colors={{ fill: '#FFF' }}
                      />
                    )
                  }
                  text={title}
                  onPress={onPress}
                />
              ))}
              <ActionsOptionsPopover actions={tagActions.more} />
            </span>
          )}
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
            <img
              src={ChatSVGS.WarningRed}
              className="message-failure-icon"
              alt="message-failure"
            />
            <span
              className="comms-font-size-small message-failure-text"
              style={theme.fontConfig.regular}
            >
              Failed to send
            </span>
          </div>
        )}
        {waGroup && chnType === 'C' && (
          <div
            style={{
              width: '100%',
              height: 1,
              backgroundColor: '#F0F0F0',
              margin: '2px 0 0',
            }}
          />
        )}
        {waGroup && chnType === 'C' && (
          <span
            className="chat-flexRowAlCenter group-info-container"
            onClick={async () => {
              const dataKey = `${msgId.split('_')[2]}` || '';

              if (
                !chatActionDrawer.open ||
                (chatActionDrawer.open &&
                  chatActionDrawer.type !==
                    ChatActionType.VIEW_WHATSAPP_GROUP_MESSAGES)
              ) {
                dispatch(
                  updateChatActionDrawer({
                    open: true,
                    type: ChatActionType.VIEW_WHATSAPP_GROUP_MESSAGES,
                    msgId: dataKey,
                  })
                );
              }

              if (
                !chatActionDrawer.msgId ||
                (chatActionDrawer.msgId && chatActionDrawer.msgId !== dataKey)
              ) {
                const res = await handleGetWaGroupMessages();
                console.log(res);
              }
              scrollToItemGroupMessage(dataKey);
            }}
          >
            <span className="group-info-icon">
              {waGroup?.name?.slice(0, 2)}
            </span>
            <span className="group-info-name">
              <span className="group-info-name-header">Group message</span>
              <span
                style={{
                  display: 'flex',
                  color: 'var(--primary-cyan-prim-p-c6)',
                }}
              >
                {waGroup?.name}
                <span className="group-info-arrow">
                  <ChevronRight height={20} width={20} />
                </span>
              </span>
            </span>
          </span>
        )}
      </div>
    );
  }
);

export const MessageTemplate = React.memo(MessageTemplateView);

// Helper function to parse phone number from vCard
const parsePhoneFromVCard = (vcard: string): string | undefined => {
  if (!vcard) return undefined;

  // Extract phone number from vCard format: TEL;type=CELL;type=VOICE;waid=919441239494:+91 94412 39494
  const telMatch = vcard.match(/TEL[^:]*:([^\n\r]+)/);
  if (telMatch) {
    const phone = telMatch[1].trim();
    // Format phone number: remove spaces and show in readable format
    // Keep + and digits, format as: +91 94412 39494
    const cleaned = phone.replace(/[^\d+]/g, '');
    if (cleaned.startsWith('+')) {
      // Format with space after country code
      return cleaned.replace(/(\+\d{2})(\d+)/, '$1 $2');
    }
    // If no +, add it for Indian numbers (starting with 91)
    if (cleaned.startsWith('91') && cleaned.length > 10) {
      return `+${cleaned.slice(0, 2)} ${cleaned.slice(2)}`;
    }
    return cleaned;
  }
  return undefined;
};

const WhatssappAccountTag: React.FC<{ displayName: string }> = ({
  displayName,
}) => {
  const { theme } = React.useContext(ThemeContext);

  return (
    <div
      style={{
        color: '#595959',
        ...theme.fontConfig.regular,
        fontSize: 16,
        padding: 0,
        gap: 2,
        borderRadius: 4,
        display: 'flex',
        alignItems: 'center',
        maxWidth: 150,
      }}
      className="comms-font-size-mini thread-tag"
    >
      <img
        src={SHARED_SVGS.LeftDown}
        style={{ width: 10, height: 10 }}
        alt=""
      />
      <span
        style={{
          textOverflow: 'ellipsis',
          overflow: 'hidden',
          whiteSpace: 'nowrap',
        }}
      >
        {displayName}
      </span>
    </div>
  );
};

const ActionButtonOnMessage: React.FC<{
  text: string;
  onPress: () => void;
  icon: JSX.Element;
}> = ({ text, onPress, icon }) => {
  const { theme } = React.useContext(ThemeContext);
  return (
    <ZoButton
      onClick={onPress}
      className="action-button-message primary-font-semibold action-btn-media"
      style={{
        ...theme.fontConfig.regular,
        cursor: 'pointer',
        color: '#FFFF',
        border: '1px solid #32A7E8',
        padding: '4px 8px',
        borderRadius: 4,
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
        height: '24px',
        boxSizing: 'border-box',
        background: '#32a7e8',
        whiteSpace: 'nowrap',
        width: 'fit-content',
      }}
      label={text}
      startIcon={icon}
    />

    // <span
    //   className="action-button-message primary-font-semibold action-btn-media"

    //   onClick={onPress}
    // >
    //   {} {text}
    // </span>
  );
};
