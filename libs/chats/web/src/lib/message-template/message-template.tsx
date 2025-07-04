import React, { forwardRef, Ref, useState } from 'react';
import { ChatActionType, theme } from '@zonofi/common';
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
  MessageTagData,
  isOrderSubTag,
  isPaymentSubTag,
  isSupportSubTag,
  getMessageTagColor,
  useGetTagActions,
  TemplateButtonTypeEnum,
} from '@zonofi/chats-common';
import { DocumentView } from './document-view';
import { Button } from '@mui/material';
import { ImageView } from './image-view';
import './message-template.scss';
import { ReplyView } from './reply-view';
import { MessageBody } from './message-body';
import { Banner } from './banner';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import {
  dispatch,
  getChatActionDrawer,
  getUserInviteId,
  getWorkspaceId,
  updateChatActionDrawer,
  useAppSelector,
  usePublishToBotMutation,
} from '@zonofi/seller-rtk-store';
import { ApplyTagPopover } from './apply-tag-popover';
import { ChevronRight } from 'lucide-react';
import { MessageLabel } from './message-label';
import { MessageTag } from './message-tag';
import { camelCase, startCase } from 'lodash';
import { ActionsOptionsPopover } from './actions-options-popover';
import { v4 as uuidv4 } from 'uuid';
import { VideoView } from './video-view';
import LaunchIcon from '@mui/icons-material/Launch';
import ReplyIcon from '@mui/icons-material/Reply';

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
    const workspaceId = useAppSelector(getWorkspaceId);
    const userInviteId = useAppSelector(getUserInviteId);
    const [publishToBotAPI] = usePublishToBotMutation();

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
    } = useGetMessageData(envelope);

    const renderedComponents = useRenderComponent(
      template,
      bannerData,
      TemplateComponents(variant),
      generateFileUrlPayload
    );

    console.log(timetoken, template);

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
    const tagActions = useGetTagActions({
      channelId: channelId || '',
      tagType: isOrderTag ? 'order' : isPaymentTag ? 'payment' : '',
      actionEvents: {
        createOrder: () => {
          const activity = {
            type: 'create',
            intent: 'order',
            conversation: { id: uuidv4() },
            channelId: channelId,
            inviteId: customerId,
            workspaceId: workspaceId,
            sellerInviteId: userInviteId,
            text,
          };
          const formData = new FormData();
          formData.append('activity', JSON.stringify(activity));
          publishToBotAPI({
            body: { formData: formData, sellerWorkspaceId: workspaceId },
          })
            .unwrap()
            .then((res: any) => {
              dispatch(
                updateChatActionDrawer({
                  open: true,
                  type: ChatActionType.CREATE_ORDER,
                  customerId,
                })
              );
            });
        },
      },
    });

    return (
      <div
        ref={ref}
        className={`message-template ${variant} ${msgType} ${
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
                  // padding: '4px 12px',
                }}
              >
                <div
                  style={{
                    color: userNameColor,
                    // padding: '4px 0px',
                    // marginRight: '16px',
                  }}
                  className="comms-font-size-small"
                >
                  {userName}
                </div>
                {envelope?.uuid === 'group-message' ? (
                  <div
                    className="user-name-number comms-font-size-mini"
                    style={{ color: '#B0B0B0' }}
                  >
                    {`+${envelope?.message?.waConfig?.whatsappPhoneNo?.slice(
                      0,
                      2
                    )} ${envelope?.message?.waConfig?.whatsappPhoneNo?.slice(
                      2
                    )}`}
                  </div>
                ) : null}
              </div>
            )}
            {(messageTag?.tag !== 'personal' ||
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
            {messageTag?.tag && (
              <div className="message-tags primary-font-semibold">
                {tagValue && (
                  <ApplyTagPopover
                    envelope={envelope}
                    selectedTag={selectedTag}
                    setSelectedTag={setSelectedTag}
                    trigger={
                      <div
                        style={{
                          backgroundColor: getMessageTagColor(tagValue),
                          color: 'white',
                          padding: '2px 4px',
                          gap: 2,
                          borderRadius: 4,
                          display: 'flex',
                          alignItems: 'center',
                        }}
                        className="comms-font-size-mini thread-tag"
                      >
                        <img
                          src={SHARED_SVGS.TagWhiteIcon}
                          style={{ width: 10, height: 10 }}
                          alt=""
                        />
                        <span>{displayText}</span>
                      </div>
                    }
                  />
                )}
                {subTagValue && <MessageTag tagKey={subTagValue} />}
              </div>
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
                onPress,
                color = theme.text.highlight,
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
                    cursor: disabled ? 'not-allowed' : 'pointer',
                    borderTop: `1px solid ${theme.text.secondary}`,
                  }}
                  onClick={() => {
                    if (navigateTo) window.open(navigateTo, '_target');
                    else onPress();
                  }}
                  className="comms-font-size-regular"
                  disabled={disabled}
                  startIcon={
                    type === TemplateButtonTypeEnum.QUICK_REPLY ? (
                      <ReplyIcon fontSize="small" />
                    ) : type === TemplateButtonTypeEnum.URL ? (
                      <LaunchIcon fontSize="small" />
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
            <span style={{ display: 'flex', padding: 6, alignItems: 'center' }}>
              {tagActions.quick.map(({ icon, title, onPress }) => (
                <ActionButtonOnMessage
                  icon={
                    <img
                      src={ChatSVGS?.[icon] || ''}
                      style={{ width: 10, height: 10, marginRight: 4 }}
                      alt=""
                    />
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
            <img src={ChatSVGS.WarningRed} className="message-failure-icon" />
            <span
              className="comms-font-size-small message-failure-text"
              style={theme.fontConfig.regular}
            >
              Failed to send
            </span>
          </div>
        )}
        {waGroup && (
          <div
            style={{
              width: '100%',
              height: 1,
              backgroundColor: '#F0F0F0',
              margin: '2px 0 0',
            }}
          />
        )}
        {waGroup && (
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
              // if (listRefGroupMessages?.current) {
              scrollToItemGroupMessage(dataKey);
              // } else {
              // console.log(
              //   'listRefGroupMessages is still undefined after timeout'
              // );
              // }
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
      {file?.map(({ link, filename, caption, generateLinkParams }, index) => (
        <ImageView
          key={index}
          link={link}
          filename={filename}
          templateName={templateName}
          caption={caption}
          generateLinkParams={generateLinkParams}
        />
      ))}
    </div>
  ),
  video: (templateName: string, text: string, file?: FileParams[]) => {
    return (
      <div>
        {text.length > 0 && (
          <div
            className={`message-header message-header-${variant} comms-font-size-regular`}
            style={theme.fontConfig.semiBold}
          >
            {text}
          </div>
        )}
        {file?.map(({ link, filename, caption, generateLinkParams }, index) => (
          <VideoView key={index} link={link} />
        ))}
      </div>
    );
  },
  body: (_: string, text: string) => <MessageBody text={text} />,
  footer: (_: string, text: string) => <MessageBody text={text} />,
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
      {file?.map(({ filename, generateLinkParams }, index) => (
        <DocumentView
          key={index}
          filename={filename || templateName}
          generateLinkParams={generateLinkParams}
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
        // marginLeft: 4,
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
    <span
      className="action-button-message"
      style={{
        ...theme.fontConfig.regular,
        fontSize: 10,
        marginRight: 4,
        cursor: 'pointer',
        color: '#000000',
        border: '1px solid #D9D9D9',
        padding: '4px 8px',
        borderRadius: 4,
        display: 'flex',
        alignItems: 'center',
      }}
      onClick={onPress}
    >
      {icon} {text}
    </span>
  );
};
