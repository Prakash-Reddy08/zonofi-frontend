import {
  MessageEnvelope,
  dispatch,
  getCurrentChannel,
  updateReplyingToMessage,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import React, { useContext, useRef, useState } from 'react';
import './message-item.scss';
import {
  COMMS_SVGS,
  findThreadIdByUUID,
  isOwnMessage,
} from '@zonofi/communication-components';
import { Avatar } from '../avatar';
import { displayDateTime } from '@zonofi/comms-helpers';
import { DisplayMessage } from './display-message';
import { MessageType, ThemeContext } from '@zonofi/shared';
import Pubnub from 'pubnub';
import { MessageActions } from './message-actions';
import Icon from 'react-native-easy-icon';
import MessageThread from './message-thread';

interface MessageContentProps {
  envelope: MessageEnvelope;
  isSubMessage?: boolean;
  scrollToBottom?: () => void;
  allowActions?: boolean;
  pubnub: Pubnub;
  isEdit: boolean;
  onCloseEdit?: () => void;
  messageActionsProps?: {
    setIsEdit: (val: boolean) => void;
    setOpenForwardModal: (val: boolean) => void;
    setAddThreadMembersDrawerOpen: (val: boolean) => void;
  };
  addReaction?: (reaction: string, messageTimetoken: string) => void;
  removeReaction?: (
    reaction: string,
    messageTimetoken: string,
    actionTimetoken: string
  ) => void;
}

export const MessageContent: React.FC<MessageContentProps> = ({
  pubnub,
  envelope,
  isSubMessage = false,
  scrollToBottom,
  allowActions,
  isEdit,
  onCloseEdit,
  messageActionsProps,
  addReaction,
  removeReaction,
}) => {
  const currentChannel = useAppSelector(getCurrentChannel);

  const { message, timetoken, channel, actions } = envelope || {};

  const { user, type, sType, source, sId } = message || {};
  const { id, fName, avatar } = user || {};

  const isIssueThread = type === MessageType.ISSUE;
  const isOwn = !isIssueThread && isOwnMessage(sId, currentChannel);
  const messageType = isIssueThread ? sType : type;
  const isForwarded = messageType === MessageType.FORWARD;
  const isEdited = actions?.['updated'];
  const delivered =
    actions?.['status']?.['delivered']?.map((val) => val.uuid).length || 0;
  const seen =
    actions?.['status']?.['seen']?.map((val) => val.uuid).length || 0;
  const ownThread = findThreadIdByUUID(actions, pubnub.getUUID());

  const { theme } = useContext(ThemeContext);

  const myElementRef = useRef<any>();

  const allowMessageActions =
    allowActions &&
    [
      MessageType.TEXT,
      MessageType.MEDIA,
      MessageType.WHATSAPP_TEMPLATE,
    ].includes(type);
  const reaction = Object.entries(actions?.['reaction'] || {});

  const [chatBubbleWidth, setChatBubbleWidth] = useState(0);

  React.useEffect(() => {
    // Function to get the width of the element
    const getWidth = () => {
      const element = myElementRef.current;
      if (element) {
        const width = element && element?.getBoundingClientRect().width;
        setChatBubbleWidth(width);
      }
    };

    // Call the function initially and whenever the component updates
    getWidth();

    // If you want to listen for window resize events and update the width accordingly
    const handleResize = () => {
      getWidth();
    };

    window.addEventListener('resize', handleResize);

    // Cleanup event listener on component unmount
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <>
      {isSubMessage && (
        <div className="forwarded-msg">
          <COMMS_SVGS.ForwardArrow height={16} width={16} /> Forwarded Message
        </div>
      )}
      <div
        className={`${getElementClass('current-msg', isOwn)} ${
          isSubMessage ? 'forwarded-marker' : ''
        }`}
      >
        {!isSubMessage && !isOwn && (
          <div className={getElementClass('user-sign', isOwn)}>
            <Avatar
              id={id || channel}
              size="mini"
              title={fName}
              imgUrl={avatar?.contentUrl}
              source={source}
            />
            <div
              style={theme.fontConfig.regular}
              className="username comms-font-size-small"
            >
              {fName === 'bot' ? 'Zoey AI' : fName || '-'}
            </div>
          </div>
        )}
        <div
          ref={myElementRef}
          className={`${getElementClass('current-msg__main', isOwn)} ${
            isSubMessage ? 'current-msg__main__subMessage' : ''
          }`}
        >
          <DisplayMessage
            messageType={messageType}
            className={getElementClass('bubble', isOwn, fName === 'bot')}
            message={message}
            channel={channel}
            actions={actions}
            timetoken={timetoken as string}
            scrollToBottom={scrollToBottom}
            allowActions={allowActions}
            isEdit={isEdit}
            onCloseEdit={onCloseEdit}
            isOwn={isOwn}
          />
          {isForwarded && (
            <MessageContent
              pubnub={pubnub}
              envelope={message.data as MessageEnvelope}
              isSubMessage={isForwarded}
              scrollToBottom={scrollToBottom}
              isEdit={false}
            />
          )}
          {reaction.length > 0 ? (
            <div
              className="pn-msg__reactions"
              style={isOwn ? { right: 10 } : { left: 10 }}
            >
              {reaction
                .sort(([, a], [, b]) => b.length - a.length)
                .map(([reaction, instances]) => {
                  const instancesLimit = 99;
                  const instancesLimited = instances.slice(0, instancesLimit);
                  const instancesOverLimit =
                    instances.length - instancesLimited.length;
                  const userReaction = instances?.find(
                    (i) => i.uuid === pubnub.getUUID()
                  );

                  return (
                    <div
                      className={`reaction ${
                        userReaction ? 'reaction--active' : ''
                      }`}
                      key={reaction}
                      // onClick={() => {
                      //   userReaction
                      //     ? removeReaction &&
                      //       removeReaction(
                      //         reaction,
                      //         envelope.timetoken as string,
                      //         userReaction.actionTimetoken as string
                      //       )
                      //     : addReaction &&
                      //       addReaction(reaction, envelope.timetoken as string);
                      // }}
                      style={theme.fontConfig.regular}
                    >
                      {reaction} {instancesLimited.length}
                      {instancesOverLimit ? '+' : ''}
                    </div>
                  );
                })}
            </div>
          ) : null}
          {!isSubMessage && (
            <div
              style={theme.fontConfig.regular}
              className={getElementClass('footer', isOwn)}
            >
              {displayDateTime(String(timetoken), 'time')}
              {isEdited && (
                <>
                  <Icon
                    name="dot-single"
                    type="entypo"
                    size={12}
                    color="#808285"
                  />
                  <span className="edited">Edited</span>
                </>
              )}
              {isOwn && (
                <>
                  <Icon
                    name="dot-single"
                    type="entypo"
                    size={12}
                    color="#808285"
                  />
                  <span>
                    <COMMS_SVGS.Eye
                      height={6}
                      width={12}
                      style={{ marginRight: 4 }}
                    />
                    {`${seen}/${delivered}`}
                  </span>
                </>
              )}
            </div>
          )}
        </div>
        {allowMessageActions && (
          <MessageActions
            envelope={envelope}
            onForwardMessage={() =>
              messageActionsProps?.setOpenForwardModal(true)
            }
            onEditMessage={() => messageActionsProps?.setIsEdit(true)}
            onCreateThread={() =>
              messageActionsProps?.setAddThreadMembersDrawerOpen(true)
            }
            chatBubbleWidth={chatBubbleWidth}
            onReplyMessage={() => {
              dispatch(updateReplyingToMessage(message));
            }}
          />
        )}
        {!isSubMessage && allowActions && ownThread && (
          <MessageThread
            threadId={ownThread?.threadId}
            timeToken={ownThread?.timeToken}
          />
        )}
      </div>
    </>
  );
};

const getElementClass = (className: string, isOwn: boolean, isBot = false) => {
  if (isBot) {
    return `${className} ${className}__bot`;
  }
  if (isOwn) {
    return `${className} ${className}__own`;
  } else return className;
};
