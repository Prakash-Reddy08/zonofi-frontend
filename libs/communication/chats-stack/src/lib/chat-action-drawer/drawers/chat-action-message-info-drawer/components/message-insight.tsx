import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';

interface MessageInsightProps {
  onSelectMsgState: (selectedMsgState: string) => any;
}

export const MessageInsight: React.FC<MessageInsightProps> = ({
  onSelectMsgState,
}) => {
  const { theme } = useContext(ThemeContext);

  const states = [
    {
      icon: COMMS_SVGS.MessageInfoSent,
      title: 'Sent',
      count: '',
    },
    // {
    //   icon: COMMS_SVGS.MessageInfoNotSent,
    //   title: 'Not Sent',
    //   count: 200,
    // },
    {
      icon: COMMS_SVGS.MessageInfoDelivered,
      title: 'Delivered',
      count: '',
    },
    // {
    //   icon: COMMS_SVGS.MessageInfoNotDelivered,
    //   title: 'Not Delivered',
    //   count: 400,
    // },
    {
      icon: COMMS_SVGS.MessageInfoSeen,
      title: 'Seen',
      count: '',
    },
  ];

  return (
    <div className="chat-action-message-info-insight">
      <div>
        <span
          className="comms-font-size-regular chat-action-message-info-insight-title"
          style={theme.fontConfig.semiBold}
        >
          50 MEMBERS
        </span>
      </div>
      <div
        className="chat-action-message-info-insight-container"
        style={theme.fontConfig.regular}
      >
        {states?.map((state, index) => {
          return (
            <>
              <div
                className="chat-action-message-info-insight-item"
                onClick={() => onSelectMsgState(state?.title)}
              >
                <div className="chat-action-message-info-insight-1">
                  <img
                    src={state?.icon}
                    className="chat-action-message-info-icon"
                  />
                  <span>{state?.title}</span>
                </div>
                <div className="chat-action-message-info-insight-2">
                  <span>{state?.count}</span>
                  <img
                    src={SHARED_SVGS.ArrowUp}
                    className="chat-action-message-info-arrow"
                  />
                </div>
              </div>
              {states?.length - 1 !== index && (
                <div className="chat-action-divider" />
              )}
            </>
          );
        })}
      </div>
    </div>
  );
};
