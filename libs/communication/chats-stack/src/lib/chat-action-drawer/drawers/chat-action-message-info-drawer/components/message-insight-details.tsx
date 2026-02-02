import { Avatar } from '@zonofi/chats-web';
import { displayDateTime } from '@zonofi/common';
import {
  getChatActionDrawer,
  getCurrentChannel,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS, ThemeContext, colors } from '@zonofi/shared';
import React, { useContext, useMemo } from 'react';
import { COMMS_SVGS } from '../../../../assets';

interface MessageInsightDetailsProps {
  onBack: () => void;
}

interface MemberStatus {
  id: string;
  name: string;
  time: number | string;
}

interface Member {
  customerId: string;
  customerName: string;
  companyName: string;
  statuses: MemberStatus[];
}

export const MessageInsightDetails: React.FC<MessageInsightDetailsProps> = ({
  onBack,
}) => {
  const { theme } = useContext(ThemeContext);
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const channel = useAppSelector(getCurrentChannel);

  const iconMap: Record<string, string> = {
    sent: COMMS_SVGS.MessageInfoSent,
    delivered: COMMS_SVGS.MessageInfoDelivered,
    seen: COMMS_SVGS.MessageInfoSeen,
    engaged: COMMS_SVGS.MessageInfoSeen,
  };

  const titleMap: Record<string, string> = {
    MESSAGE_SENT: 'Sent',
    MESSAGE_DELIVERED: 'Delivered',
    MESSAGE_SEEN: 'Seen',
    MESSAGE_ENGAGED: 'Engaged',
  };

  const rawStatuses = actionDrawer?.msgEnvolope?.actions?.['status'] || {};

  /**
   * Build members grouped by customerId
   */
  const members: Member[] = useMemo(() => {
    const memberMap = new Map<string, Member>();

    Object.entries(rawStatuses).forEach(([rawKey, arr]) => {
      const [statusKey, uuid, name] = rawKey.split('|');

      const obj = arr?.[0];
      if (!titleMap[statusKey]) return;

      const customerId = uuid || channel?.customerId || '';
      const customerName = name || channel?.channelName || '';

      const status: MemberStatus = {
        id: titleMap[statusKey].toLowerCase(),
        name: titleMap[statusKey],
        time: obj?.actionTimetoken,
      };

      if (!memberMap.has(customerId)) {
        memberMap.set(customerId, {
          customerId,
          customerName,
          companyName: channel?.companyName || '',
          statuses: [status],
        });
      } else {
        memberMap.get(customerId)!.statuses.push(status);
      }
    });

    return Array.from(memberMap.values());
  }, [rawStatuses, channel]);

  return (
    <div className="chat-action-message-info-insight">
      {/* Header */}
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
          {members.length} MEMBERS
        </span>
      </div>

      {/* Body */}
      <div
        className="chat-action-message-info-insight-container"
        style={theme.fontConfig.regular}
      >
        {members.map((member, index) => (
          <React.Fragment key={member.customerId || index}>
            <div className="chat-action-message-info-insight-details-item">
              {/* Member identity */}
              <div className="insight-details-row-1">
                <Avatar
                  id={member.customerId}
                  size="small"
                  title={member.customerName}
                />
                <div className="insight-details-row-1-col-2">
                  <span className="comms-font-size-regular">
                    {member.customerName}
                  </span>
                  {member.companyName && (
                    <span
                      className="comms-font-size-small"
                      style={{ color: '#808285' }}
                    >
                      {member.companyName}
                    </span>
                  )}
                </div>
              </div>

              {/* Status list */}
              <div className="insight-details-row-2">
                {member.statuses.map((status, i) => (
                  <div
                    key={i}
                    className="insight-details-row-2-item comms-font-size-small"
                  >
                    <div className="insight-details-row-2-item-col-1">
                      <img src={iconMap[status.id]} />
                      <span>{status.name}</span>
                    </div>
                    <span className="insight-details-row-2-item-col-2">
                      {displayDateTime(status.time?.toString())}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {members.length - 1 !== index && (
              <div className="chat-action-divider" />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};
