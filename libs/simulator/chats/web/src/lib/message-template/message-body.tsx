import React from 'react';
import { chatStyles, MessageBodyProps } from '@zonofi/simulator-chats-common';
import { extractLinks, theme } from '@zonofi/simulator-common';
import DOMPurify from 'dompurify';
import Parser from 'html-react-parser';
import { getChatWidgetTheme, useAppSelector } from '@zonofi/simulator-store';

export const MessageBody: React.FC<MessageBodyProps> = ({ text, variant }) => {
  if (text.length === 0) return null;
  const parts = (text || '')?.split(/(\*.*?\*|_.*?_)/g) || [];
  const chatWidgetTheme = useAppSelector(getChatWidgetTheme);
  console.log(variant, 'variant ==========>');
  return (
    <div
      className="message-body comms-font-size-regular"
      style={{
        ...chatStyles.fontRegular14Primary,
        color:
          variant !== 'sender'
            ? chatWidgetTheme?.colors?.senderTextColor
            : chatWidgetTheme?.colors?.receiverTextColor,
      }}
    >
      {parts.map((part, index) => {
        if (part.startsWith('*') && part.endsWith('*')) {
          return (
            <span key={index} style={theme.fontConfig.semiBold}>
              {renderTextWithLinks(part.slice(1, -1))}
            </span>
          );
        } else if (part.startsWith('_') && part.endsWith('_')) {
          return (
            <span
              key={index}
              style={{ fontStyle: 'italic', ...theme.fontConfig.regular }}
            >
              {renderTextWithLinks(part.slice(1, -1))}
            </span>
          );
        } else {
          return (
            <span key={index} style={theme.fontConfig.regular}>
              {renderTextWithLinks(part)}
            </span>
          );
        }
      })}
    </div>
  );
};

const renderTextWithLinks = (
  text: string
): string | JSX.Element | JSX.Element[] => {
  const links = extractLinks(text);
  let messageText = DOMPurify.sanitize(text);
  if (links) {
    links.forEach((link) => {
      const anchorTag = `<a href="${link}" target="_blank">${link}</a>`;
      messageText = messageText.replace(link, anchorTag);
    });
  }
  return Parser(messageText);
};
