import { Avatar } from '@zonofi/chats-web';
import { getChatActionDrawer, useAppSelector } from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';

interface MessageInsightDetailsProps {
  selectedMsgState: string;
}

interface Member {
  customerName: string;
  companyName: string;
  statuses: {
    name: string;
    time: number;
  }[];
}

export const MessageInsightDetails: React.FC<MessageInsightDetailsProps> = ({
  selectedMsgState,
}) => {
  const { theme } = useContext(ThemeContext);
  const actionDrawer = useAppSelector(getChatActionDrawer);

  console.log('actionDrawer: ', actionDrawer);

  const members: Member[] = [
    {
      customerName: 'Sanjay',
      companyName: 'Aditya',
      statuses: [
        {
          name: 'Seen',
          time: 123,
        },
        {
          name: 'Delivered',
          time: 123,
        },
        {
          name: 'Sent',
          time: 123,
        },
      ],
    },
  ];

  return (
    <div className="chat-action-message-info-insight">
      <div>
        <span
          className="comms-font-size-regular chat-action-message-info-insight-title"
          style={theme.fontConfig.semiBold}
        >
          {members?.length} MEMBERS
        </span>
      </div>
      <div
        className="chat-action-message-info-insight-container"
        style={theme.fontConfig.regular}
      >
        {members?.map((member, index) => {
          return (
            <>
              <div className="chat-action-message-info-insight-details-item">
                <div className="insight-details-row-1">
                  <Avatar id="" size="small" title={member?.customerName} />
                  <div className="insight-details-row-1-col-2">
                    <span>{member?.customerName}</span>
                    <span>{member?.companyName}</span>
                  </div>
                </div>
                <div className="insight-details-row-2">
                  {member?.statuses?.map((status) => {
                    return (
                      <div>
                        <img />
                        <span>{status?.name}</span>
                        <span>{status?.time}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {members?.length - 1 !== index && (
                <div className="chat-action-divider" />
              )}
            </>
          );
        })}
      </div>
    </div>
  );
};
