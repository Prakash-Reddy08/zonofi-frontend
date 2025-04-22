import React, { ReactNode } from 'react';
import './message-bot-setting-container.scss';

interface MessageBotSettingContainerProps {
  children: ReactNode;
  title: string;
  description: string;
}

export const MessageBotSettingContainer: React.FC<
  MessageBotSettingContainerProps
> = ({ children, title, description }) => {
  return (
    <div className="message-bot-setting-container">
      <div className="message-bot-setting-container-header">
        <span className="primary-font-semibold seller-font-size-medium">
          {title}
        </span>
        <span className="primary-font-regular seller-font-size-regular">
          {description}
        </span>
      </div>
      <div>{children}</div>
    </div>
  );
};
