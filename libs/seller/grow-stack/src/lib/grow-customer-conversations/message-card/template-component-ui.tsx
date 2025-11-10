import React from 'react';
import { TemplateComponentsProps } from '@zonofi/common/hooks/render-template-ui';
import { renderTextWithLinks } from './helpers';
import { FileParams } from '@zonofi/common/types/interface';
import { AudioBubble } from '@zonofi/chats-web/message-template/audio-bubble/audio-bubble';

export const TemplateComponents: TemplateComponentsProps = {
  video: (_x: string, _y: string, file?: FileParams[]) =>
    file ? (
      <div className="msg-contents-node">
        {file.map(({ link, filename }) => (
          <a href={link} target="_blank" rel="noreferrer">
            {filename}
          </a>
        ))}
      </div>
    ) : null,
  image: (_x: string, _y: string, file?: FileParams[]) =>
    file ? (
      <div className="msg-contents-node">
        {file.map(({ link, filename }) => (
          <img src={link} alt={filename} />
        ))}
      </div>
    ) : null,
  header: (_: string, text: string) => <MessageBody text={text} />,
  body: (templateName: string, text: string) => (
    <MessageBody text={text} templateName={templateName} />
  ),
  document: (_x: string, _y: string, file?: FileParams[]) =>
    file ? (
      <div className="msg-contents-node">
        {file.map(({ link, filename }) => (
          <a href={link} target="_blank" rel="noreferrer">
            {filename}
          </a>
        ))}
      </div>
    ) : null,
  audio: (templateName: string, text: string, file?: FileParams[]) => {
    console.log('test: file: ', file);
    return (
      <div>
        {file?.map(({ link, filename, caption, generateLinkParams }, index) => (
          <AudioBubble
            filename={filename}
            link={link || ''}
            generateLinkParams={generateLinkParams}
          />
        ))}
      </div>
    );
  },
  banner: () => null,
  footer: (_: string, text: string) => <MessageBody text={text} />,
  button: () => null,
  location: (_: string, text: string) => <MessageBody text={text} />,
  contact: (_: string, text: string) => <MessageBody text={text} />,
};

interface MessageBodyProps {
  text: string;
  templateName?: string;
}

const MessageBody: React.FC<MessageBodyProps> = ({ text, templateName }) => {
  if (text.length === 0) return null;
  const parts = (text || '')?.split(/(\*.*?\*|_.*?_)/g) || [];

  return (
    <div
      key="body"
      className={
        templateName?.toLowerCase() === 'unknown'
          ? 'msg-contents-node-body font-italic'
          : 'msg-contents-node-body font-regular'
      }
    >
      {parts.map((part, index) => {
        if (part.startsWith('*') && part.endsWith('*')) {
          return (
            <span key={index} className="msg-contents-node-body font-semiBold">
              {renderTextWithLinks(part.slice(1, -1))}
            </span>
          );
        } else if (part.startsWith('_') && part.endsWith('_')) {
          return (
            <span
              key={index}
              className="msg-contents-node-body font-regular font-italic"
            >
              {renderTextWithLinks(part.slice(1, -1))}
            </span>
          );
        } else {
          return (
            <span key={index} className="msg-contents-node-body">
              {renderTextWithLinks(part)}
            </span>
          );
        }
      })}
    </div>
  );
};
