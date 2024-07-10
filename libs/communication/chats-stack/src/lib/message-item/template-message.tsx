import React, { useContext } from 'react';
import { ThemeContext } from '@zonofi/shared';
import { WhatsappTemplateData } from '@zonofi/seller-rtk-store';
import { Template } from '@zonofi/common';

interface TemplateMessageProps {
  messageData: Template;
  className: string;
  templateData: WhatsappTemplateData[];
  text: string;
}

const TemplateMessage: React.FC<TemplateMessageProps> = ({
  messageData,
  className,
  templateData,
  text,
}) => {
  const { theme } = useContext(ThemeContext);

  const currentTemplateName = '';
  const str = text;

  // Split the string into lines and handle components enclosed within double curly braces
  const parts = str.split('\n').map((line, index) => {
    const paramsValueArray = (
      messageData as any
    )?.components?.body?.parameters.map(
      //@ts-ignore
      (item) => item.text
    );
    const lines = line.split(/(\{\{\d+\}\})/).map((part, index) => {
      // Check if the part matches the pattern {{number}}
      if (part.match(/\{\{\d+\}\}/)) {
        // If it matches, render it as a separate component
        const number = part.match(/\d+/)[0];
        return <>{paramsValueArray[index]}</>;
      } else {
        // If it doesn't match, return it as a text
        return part;
      }
    });
    return (
      // Render each line with a <br/> tag
      <React.Fragment key={index}>
        {lines}
        <br />
      </React.Fragment>
    );
  });

  return (
    <div
      className={className + ' comms-message-bubble-text'}
      style={{ ...theme.fontConfig.regular }}
    >
      {parts}
    </div>
  );
};

export default TemplateMessage;
