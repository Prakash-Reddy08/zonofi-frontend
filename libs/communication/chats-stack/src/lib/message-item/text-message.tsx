import React, { useContext, useState } from 'react';
import Parser from 'html-react-parser';
import DOMPurify from 'dompurify';
import { COMMS_SVGS, extractLinks } from '@zonofi/communication-components';
import { TextInput } from '../text-input';
import { ThemeContext } from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import {
  dispatch,
  updateSelectedMessageData,
  MessageType,
} from '@zonofi/seller-rtk-store';
import { ChatActionType, MessageAction, MessagePayload } from '@zonofi/common';

interface TextMessageProps {
  text: string;
  className: string;
  isEdit: boolean;
  onConfirm?: (text: string) => void;
  onCancel?: () => void;
  action?: string;
  onActionButton?: (type: ChatActionType) => void;
  customStyle?: React.CSSProperties;
  message?: MessagePayload;
  channel?: string;
  timetoken?: string;
  actions?: MessageAction;
  isReply?: boolean;
}

const TextMessage: React.FC<TextMessageProps> = ({
  text,
  className,
  isEdit,
  onConfirm,
  onCancel,
  action,
  onActionButton,
  customStyle,
  channel,
  message,
  actions,
  timetoken,
  isReply,
}) => {
  const [formattedText, setFormattedText] = useState<string>(text);

  React.useEffect(() => {
    if (isEdit) {
      setFormattedText(text);
    } else {
      const links = extractLinks(text);
      let messageText = text;
      if (links) {
        links.forEach((link) => {
          const anchorTag = `<a href="${link}" target="_blank">${link}</a>`;
          messageText = messageText.replace(link, anchorTag);
        });
      }
      setFormattedText(messageText);
    }
  }, [isEdit, text]);

  const { theme } = useContext(ThemeContext);

  return isEdit ? (
    <RenderEditMessage
      initialText={text}
      onConfirm={onConfirm}
      onCancel={onCancel}
    />
  ) : text.length ? (
    <div
      className={(!isReply ? className : '') + ' comms-message-bubble-text'}
      style={{ ...theme.fontConfig.regular, ...customStyle }}
    >
      {Parser(DOMPurify.sanitize(formattedText))}
      {!isReply && action && (
        <ActionButton
          action={action}
          channel={channel}
          message={message}
          onActionButton={onActionButton}
          actions={actions}
          timetoken={timetoken}
        />
      )}
    </div>
  ) : null;
};

interface RenderEditMessageProps {
  initialText: string;
  onConfirm: (text: string) => void;
  onCancel: () => void;
}

const RenderEditMessage: React.FC<RenderEditMessageProps> = ({
  initialText,
  onConfirm,
  onCancel,
}) => {
  const [text, setText] = useState(initialText);

  const handleConfirm = () => {
    onConfirm(text);
  };

  return (
    <div className="edit">
      <TextInput
        className="edit__textarea comms-message-bubble-text"
        onInputChange={setText}
        onEnterPress={handleConfirm}
        initialText={text}
        rows={Math.max(
          text.split('\n').length,
          Math.ceil(initialText?.length / 100),
          1
        )}
      />
      <div className="edit__options">
        <COMMS_SVGS.CloseCross
          className="icon comms-message-bubble-icon"
          onClick={onCancel}
        />
        <COMMS_SVGS.DoneTick
          className="icon comms-message-bubble-icon"
          onClick={handleConfirm}
        />
      </div>
    </div>
  );
};

const actionButton: Record<
  string,
  {
    text: string;
    type: ChatActionType;
  }
> = {
  [MessageType.PRICE_LIST]: {
    text: 'Send Price List',
    type: ChatActionType.SEND_PRICES,
  },
  [MessageType.CUSTOMER_NOT_FOUND]: {
    text: 'Accept and create Customer',
    type: ChatActionType.ACCEPT_CUSTOMER,
  },
};

const ActionButton: React.FC<{
  action: string;
  onActionButton: (type: string) => void;
  channel: string;
  message: MessagePayload;
  actions: MessageAction;
  timetoken: string;
}> = ({ action, onActionButton, channel, message, actions, timetoken }) => {
  if (!actionButton?.[action]) return null;
  const { text, type } = actionButton?.[action] || {};

  const customStyle = {
    borderColor: '#6BBE4E',
    color: '#6BBE4E',
  };
  return (
    <div
      className="action-button"
      style={
        actions?.['acceptCustomer']
          ? { ...customStyle, background: 'white' }
          : {
              background: 'white',
            }
      }
      onClick={() => {
        dispatch(
          updateSelectedMessageData({ channel, message, actions, timetoken })
        );

        if (type !== ChatActionType.ACCEPT_CUSTOMER) {
          onActionButton(type);
        } else if (!actions?.['acceptCustomer']) {
          onActionButton(type);
        }
      }}
    >
      {actions?.['acceptCustomer'] ? (
        <Icon
          name="checkcircle"
          type="antdesign"
          //@ts-ignore
          style={{ transform: 'translateY(1px)' }}
          color="#6BBE4E"
          size={14}
        />
      ) : (
        <Icon
          name="paper-airplane"
          type="octicon"
          //@ts-ignore
          style={{ transform: 'translateY(1px)' }}
          color="#4500FF"
          size={14}
        />
      )}

      {actions?.['acceptCustomer'] ? 'User Created' : text}
    </div>
  );
};

export default TextMessage;
