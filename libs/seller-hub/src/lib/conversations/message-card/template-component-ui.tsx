import { TemplateComponentsProps } from '@zonofi/common/hooks/render-template-ui';
import { renderTextWithLinks } from './helpers';

export const TemplateComponents: TemplateComponentsProps = {
  video: () => null,
  image: () => null,
  header: (_: string, text: string) => <MessageBody text={text} />,
  body: (_: string, text: string) => <MessageBody text={text} />,
  document: () => null,
  banner: () => null,
  footer: (_: string, text: string) => <MessageBody text={text} />,
  button: () => null,
};

interface MessageBodyProps {
  text: string;
}

const MessageBody: React.FC<MessageBodyProps> = ({ text }) => {
  if (text.length === 0) return null;
  const parts = (text || '')?.split(/(\*.*?\*|_.*?_)/g) || [];
  return (
    <div className="msg-contents-node-body font-regular">
      {parts.map((part, index) => {
        if (part.startsWith('*') && part.endsWith('*')) {
          return (
            <span key={index} className="font-semiBold">
              {renderTextWithLinks(part.slice(1, -1))}
            </span>
          );
        } else if (part.startsWith('_') && part.endsWith('_')) {
          return (
            <span key={index} className="font-regular font-italic">
              {renderTextWithLinks(part.slice(1, -1))}
            </span>
          );
        } else {
          return <span key={index}>{renderTextWithLinks(part)}</span>;
        }
      })}
    </div>
  );
};
