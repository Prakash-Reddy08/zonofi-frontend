import { Avatar } from '@zonofi/chats-web';
import { displayDateTime } from '@zonofi/common';
import {
  getChatActionDrawer,
  getCurrentChannel,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS, ThemeContext, colors } from '@zonofi/shared';
import React, { useContext } from 'react';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';

interface MessageInsightDetailsProps {
  onBack: () => any;
}

interface Member {
  customerName: string;
  companyName: string;
  statuses?: {
    id: string;
    name: string;
    time: number | string;
  }[];
}

export const MessageInsightDetails: React.FC<MessageInsightDetailsProps> = ({
  onBack,
}) => {
  const iconMap: Record<string, any> = {
    sent: COMMS_SVGS.MessageInfoSent,
    delivered: COMMS_SVGS.MessageInfoDelivered,
    seen: COMMS_SVGS.MessageInfoSeen,
  };
  const titleMap: Record<string, any> = {
    EX_MESSAGE_SENT: 'Sent',
    EX_MESSAGE_DELIVERED: 'Delivered',
    EX_MESSAGE_SEEN: 'Seen',
    EX_MESSAGE_ENGAGED: 'Engaged',
  };
  const { theme } = useContext(ThemeContext);
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const channel = useAppSelector(getCurrentChannel);

  const statuses = actionDrawer?.msgEnvolope?.actions?.['status'];

  console.log('actionDrawer: ', actionDrawer);
  console.log('statuses: ', statuses);
  console.log('channel: ', channel);

  const temp =
    statuses &&
    Object.keys(statuses)?.map((key: string) => {
      let obj = statuses[key]?.[0];
      return {
        id: titleMap[key]?.toLowerCase(),
        name: titleMap[key],
        time: obj?.actionTimetoken,
      };
    });

  const members: Member[] = [
    {
      customerName: channel?.channelName,
      companyName: channel?.companyName || '',
      statuses: temp,
    },
  ];

  return (
    <div className="chat-action-message-info-insight">
      <div className="chat-action-message-info-insight-header">
        <img
          src={SHARED_SVGS.ArrowUp}
          color={colors.gray.primary}
          onClick={onBack}
          style={{
            width: 16,
            height: 16,
            cursor: 'pointer',
            rotate: '90deg',
          }}
        />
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
                    <span className="comms-font-size-regular">
                      {member?.customerName}
                    </span>
                    <span
                      className="comms-font-size-small"
                      style={{ color: '#808285' }}
                    >
                      {member?.companyName}
                    </span>
                  </div>
                </div>
                <div className="insight-details-row-2">
                  {member?.statuses?.map((status) => {
                    return (
                      <div className="insight-details-row-2-item comms-font-size-small">
                        <div className="insight-details-row-2-item-col-1">
                          <img src={iconMap?.[status.id]} />
                          <span>{status?.name}</span>
                        </div>
                        <span className="insight-details-row-2-item-col-2">
                          {displayDateTime(status?.time?.toString())}
                        </span>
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
