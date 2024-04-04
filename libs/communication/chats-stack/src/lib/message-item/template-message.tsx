import React, { useContext, useState } from 'react';
import Parser from 'html-react-parser';
import { COMMS_SVGS, extractLinks } from '@zonofi/communication-components';
import { TextInput } from '../text-input';
import { ChatActionType, MessageType, ThemeContext } from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import {
  GetWhatsappTemplateResponse,
  MessageAction,
  MessagePayload,
  TemplateFormat,
  dispatch,
  updateSelectedMessageData,
} from '@zonofi/seller-rtk-store';

interface TemplateMessageProps {
  messageData: TemplateFormat;
  className: string;
  templateData: GetWhatsappTemplateResponse[];
}

const TemplateMessage: React.FC<TemplateMessageProps> = ({
  messageData,
  className,
  templateData,
}) => {
  const { theme } = useContext(ThemeContext);

  const currentTemplateName = messageData.name;
  const str =
    templateData.find((item) => item.name === currentTemplateName)
      ?.components[0]?.text ?? '';

  // Split the string into lines and handle components enclosed within double curly braces
  const parts = str.split('\n').map((line, index) => {
    const paramsValueArray = messageData?.components?.body?.parameters.map(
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
