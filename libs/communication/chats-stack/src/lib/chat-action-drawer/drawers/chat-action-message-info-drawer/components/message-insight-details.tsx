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
  selectedStatus: string;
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
  isContact: boolean;
}

const iconMap: Record<string, string> = {
  MESSAGE_SENT: COMMS_SVGS.MessageInfoSent,
  MESSAGE_DELIVERED: COMMS_SVGS.MessageInfoDelivered,
  MESSAGE_SEEN: COMMS_SVGS.MessageInfoSeen,
  MESSAGE_ENGAGED: COMMS_SVGS.MessageInfoSeen,
};

const titleMap: Record<string, string> = {
  MESSAGE_SENT: 'Sent',
  MESSAGE_DELIVERED: 'Delivered',
  MESSAGE_SEEN: 'Seen',
  MESSAGE_ENGAGED: 'Engaged',
};

const STATUS_ORDER: Record<string, number> = {
  MESSAGE_SENT: 1,
  MESSAGE_DELIVERED: 2,
  MESSAGE_SEEN: 3,
  MESSAGE_ENGAGED: 4,
};

export const MessageInsightDetails: React.FC<MessageInsightDetailsProps> = ({
  onBack,
  selectedStatus,
}) => {
  const { theme } = useContext(ThemeContext);
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const channel = useAppSelector(getCurrentChannel);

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
        id: statusKey,
        name: titleMap[statusKey],
        time: obj?.actionTimetoken,
      };

      if (!memberMap.has(customerId)) {
        memberMap.set(customerId, {
          customerId,
          customerName,
          companyName: channel?.companyName || '',
          statuses: [status],
          isContact: customerId !== channel?.customerId,
        });
      } else {
        memberMap.get(customerId)!.statuses.push(status);
      }
    });

    return Array.from(memberMap.values())
      .map((member) => ({
        ...member,
        statuses: [...member.statuses].sort(
          (a, b) => STATUS_ORDER[a.id] - STATUS_ORDER[b.id]
        ),
      }))
      .filter((member) =>
        member.statuses.some((status) => status.id === selectedStatus)
      );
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
                <div className="avatar-with-badge">
                  <Avatar
                    id={member.customerId}
                    size="small"
                    title={member.customerName}
                  />
                  {member.isContact && (
                    <div className="avatar-badge">
                      <Avatar
                        id={channel?.id ?? ''}
                        size="x_mini"
                        title={channel?.channelName ?? '#'}
                      />
                    </div>
                  )}
                </div>

                {member.isContact && (
                  <span className="comms-font-size-small">Contact</span>
                )}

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
