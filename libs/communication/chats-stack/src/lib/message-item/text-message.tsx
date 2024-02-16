import React, { useState } from 'react';
import Parser from 'html-react-parser';
import { COMMS_SVGS, extractLinks } from '@zonofi/communication-components';
import { TextInput } from '../text-input';

interface TextMessageProps {
  text: string;
  className: string;
  isEdit: boolean;
  onConfirm?: (text: string) => void;
  onCancel?: () => void;
}

const TextMessage: React.FC<TextMessageProps> = ({
  text,
  className,
  isEdit,
  onConfirm,
  onCancel,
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

  return isEdit ? (
    <RenderEditMessage
      initialText={text}
      onConfirm={onConfirm}
      onCancel={onCancel}
    />
  ) : text.length ? (
    <div className={className}>{Parser(formattedText)}</div>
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
        initialText={initialText}
        rows={Math.ceil(initialText?.length / 100) || 1}
      />
      <div className="edit__options">
        <COMMS_SVGS.CloseCross className="icon" onClick={onCancel} />
        <COMMS_SVGS.DoneTick className="icon" onClick={handleConfirm} />
      </div>
    </div>
  );
};

export default TextMessage;
