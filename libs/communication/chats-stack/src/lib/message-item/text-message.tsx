import React, { useContext, useRef, useState } from 'react';
import Parser from 'html-react-parser';
import { COMMS_SVGS, extractLinks } from '@zonofi/communication-components';
import { TextInput } from '../text-input';
import { ChatActionType, MessageType, ThemeContext } from '@zonofi/shared';
import Icon from 'react-native-easy-icon';

interface TextMessageProps {
  text: string;
  className: string;
  isEdit: boolean;
  onConfirm?: (text: string) => void;
  onCancel?: () => void;
  action?: string;
  onActionButton?: (type: ChatActionType) => void;
}

const TextMessage: React.FC<TextMessageProps> = ({
  text,
  className,
  isEdit,
  onConfirm,
  onCancel,
  action,
  onActionButton,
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

  // const containerRef = useRef();

  // const containerHeight = containerRef?.current?.clientHeight;
  // const textHeight = containerRef?.current?.scrollHeight;

  // if (textHeight > containerHeight) {
  //   console.log('Text is multiline');
  // } else {
  //   console.log('Text is single-line');
  // }

  return isEdit ? (
    <RenderEditMessage
      initialText={text}
      onConfirm={onConfirm}
      onCancel={onCancel}
    />
  ) : text.length ? (
    <div
      // ref={containerRef}
      className={className}
      style={{ ...theme.fontConfig.regular, fontSize: 14 }}
      // className={
      //   containerHeight > textHeight ? className : className + '__multiline'
      // }
    >
      {Parser(formattedText)}
      {action && (
        <ActionButton action={action} onActionButton={onActionButton} />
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
        className="edit__textarea"
        onInputChange={setText}
        onEnterPress={handleConfirm}
        initialText={text}
        rows={Math.ceil(initialText?.length / 100) || 1}
      />
      <div className="edit__options">
        <COMMS_SVGS.CloseCross className="icon" onClick={onCancel} />
        <COMMS_SVGS.DoneTick className="icon" onClick={handleConfirm} />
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
};

const ActionButton: React.FC<{
  action: string;
  onActionButton: (type: string) => void;
}> = ({ action, onActionButton }) => {
  if (!actionButton?.[action]) return null;
  const { text, type } = actionButton?.[action] || {};
  return (
    <div className="action-button" onClick={() => onActionButton(type)}>
      <Icon name="paper-airplane" type="octicon" color="#4500FF" size={14} />
      {text || ''}
    </div>
  );
};

export default TextMessage;
