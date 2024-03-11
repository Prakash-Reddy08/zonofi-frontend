import {
  MessageEnvelope,
  getCurrentChannel,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import React, { useContext, useRef, useState } from 'react';
import './message-item.scss';
import { usePubNub } from 'pubnub-react';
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
import { ForwardMessage } from '../forward-message';
import { AddThreadMembers } from '@zonofi/comms-channels-stack';
import Icon from 'react-native-easy-icon';
import MessageThread from './message-thread';

interface MessageItemProps {
  envelope: MessageEnvelope;
  isSubMessage?: boolean;
  scrollToBottom?: () => void;
  allowActions?: boolean;
}

export const MessageItem: React.FC<MessageItemProps> = ({
  envelope,
  isSubMessage = false,
  scrollToBottom,
  allowActions = false,
}) => {
  const pubnub = usePubNub();
  const [openForwardModal, setOpenForwardModal] = useState(false);
  const [addThreadMembersDrawerOpen, setAddThreadMembersDrawerOpen] =
    useState(false);
  const [isEdit, setIsEdit] = useState(false);

  const { message, uuid, publisher, timetoken, actions } = envelope || {};
  const { type } = message || {};

  const deleted = !!Object.keys(actions?.['deleted'] || {}).length;
  if (deleted) return null;

  const isValidMessageType = Object.values(MessageType).includes(type);

  if (!isValidMessageType) return null;

  const msgUuid = uuid || publisher || '';
  const isIssueThread = type === MessageType.ISSUE;
  const isOwn = !isIssueThread && isOwnMessage(pubnub, msgUuid);

  const allowMessageActions =
    allowActions && ![MessageType.ORDER, MessageType.PRICE_LIST].includes(type);

  return (
    <>
      <div className={getElementClass('pn-msg', isOwn)} key={timetoken}>
        {isIssueThread && <div className="issue-thread-marker" />}
        <div className={getElementClass('message-container', isOwn)}>
          <MessageContent
            pubnub={pubnub}
            envelope={envelope}
            isSubMessage={isSubMessage}
            scrollToBottom={scrollToBottom}
            allowActions={allowMessageActions}
            isEdit={isEdit}
            onCloseEdit={() => setIsEdit(false)}
            messageActionsProps={{
              setIsEdit,
              setAddThreadMembersDrawerOpen,
              setOpenForwardModal,
            }}
          />
        </div>
      </div>
      <ForwardMessage
        openModal={openForwardModal}
        onClose={() => setOpenForwardModal(false)}
        envelope={envelope}
      />
      <AddThreadMembers
        messageEnvelope={envelope}
        open={addThreadMembersDrawerOpen}
        onClose={() => {
          setAddThreadMembersDrawerOpen(false);
        }}
        tabSelection="customers"
        displayMessage={<MessageItem envelope={envelope} />}
      />
    </>
  );
};

interface MessageContentProps extends MessageItemProps {
  pubnub: Pubnub;
  isEdit: boolean;
  onCloseEdit?: () => void;
  messageActionsProps?: {
    setIsEdit: (val: boolean) => void;
    setOpenForwardModal: (val: boolean) => void;
    setAddThreadMembersDrawerOpen: (val: boolean) => void;
  };
}

const MessageContent: React.FC<MessageContentProps> = ({
  pubnub,
  envelope,
  isSubMessage = false,
  scrollToBottom,
  allowActions,
  isEdit,
  onCloseEdit,
  messageActionsProps,
}) => {
  const { message, uuid, publisher, timetoken, channel, actions } =
    envelope || {};

  const { user, type, sType, source } = message || {};
  const { id, fName, avatar } = user || {};

  const msgUuid = uuid || publisher || '';
  const isIssueThread = type === MessageType.ISSUE;
  const isOwn = !isIssueThread && isOwnMessage(pubnub, msgUuid);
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
    allowActions && ![MessageType.ORDER, MessageType.PRICE_LIST].includes(type);

  const [chatBubbleWidth, setChatBubbleWidth] = useState(0);
  const channelName = useAppSelector(getCurrentChannel)?.channelName;

  React.useEffect(() => {
    // Function to get the width of the element
    const getWidth = () => {
      const element = myElementRef.current;
      if (element) {
        const width = element && element?.getBoundingClientRect().width;
        console.log('Element width:', width);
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
              title={fName || channelName}
              imgUrl={avatar?.contentUrl}
              source={
                source === 'whatsapp'
                  ? 'whatsapp'
                  : fName === 'bot'
                  ? 'bot'
                  : ''
              }
            />
            <div
              style={theme.fontConfig.regular}
              className="username comms-font-size-small"
            >
              {fName === 'bot' ? 'Zoey AI' : fName || channelName}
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
            />
          )}
          {isForwarded && (
            <MessageContent
              pubnub={pubnub}
              envelope={message.data as MessageEnvelope}
              isSubMessage={isForwarded}
              scrollToBottom={scrollToBottom}
              isEdit={false}
            />
          )}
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
