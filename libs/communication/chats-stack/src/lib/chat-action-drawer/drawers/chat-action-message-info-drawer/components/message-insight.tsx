import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import {
  getChatActionDrawer,
  getCurrentChannel,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

interface MessageInsightProps {
  onSelectMsgState: (selectedMsgState: { id: string; title: string }) => any;
}

export const MessageInsight: React.FC<MessageInsightProps> = ({
  onSelectMsgState,
}) => {
  const { theme } = useContext(ThemeContext);
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const channel = useAppSelector(getCurrentChannel);

  const statuses = actionDrawer?.msgEnvolope?.actions?.['status'];

  const statusesKeys = statuses && Object.keys(statuses);

  let states = [
    {
      id: 'EX_MESSAGE_SEEN',
      icon: COMMS_SVGS.MessageInfoSeen,
      title: 'Seen',
      count: 0,
    },
    // {
    //   id: '',
    //   icon: COMMS_SVGS.MessageInfoNotDelivered,
    //   title: 'Not Delivered',
    //   count: 400,
    // },
    {
      id: 'EX_MESSAGE_DELIVERED',
      icon: COMMS_SVGS.MessageInfoDelivered,
      title: 'Delivered',
      count: 0,
    },

    // {
    //   id: '',
    //   icon: COMMS_SVGS.MessageInfoNotSent,
    //   title: 'Not Sent',
    //   count: 200,
    // },
    {
      id: 'EX_MESSAGE_SENT',
      icon: COMMS_SVGS.MessageInfoSent,
      title: 'Sent',
      count: 0,
    },
  ];

  states = states?.map((state) => {
    if (statusesKeys?.includes(state?.id)) {
      return {
        ...state,
        count: state?.count + 1,
      };
    }
    return state;
  });

  return (
    <div className="chat-action-message-info-insight">
      {/* <div>
        <span
          className="comms-font-size-regular chat-action-message-info-insight-title"
          style={theme.fontConfig.semiBold}
        >
          {channel?.teamMembers?.length} MEMBERS
        </span>
      </div> */}
      <div
        className="chat-action-message-info-insight-container"
        style={theme.fontConfig.regular}
      >
        {states?.map((state, index) => {
          return (
            <>
              <div
                className="chat-action-message-info-insight-item"
                onClick={() =>
                  state?.count !== 0 &&
                  onSelectMsgState({ id: state?.id, title: state?.title })
                }
              >
                <div className="chat-action-message-info-insight-1">
                  <img
                    src={state?.icon}
                    className="chat-action-message-info-icon"
                  />
                  <span className="comms-font-size-regular">
                    {state?.title}
                  </span>
                </div>
                <div className="chat-action-message-info-insight-2">
                  <span className="comms-font-size-regular">
                    {state?.count}
                  </span>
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
