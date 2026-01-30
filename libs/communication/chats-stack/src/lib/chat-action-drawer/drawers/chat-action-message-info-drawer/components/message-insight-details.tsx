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
   * Build members grouped by uuid (or channel fallback)
   * and append statuses if the same member repeats.
   */
  const members: Member[] = useMemo(() => {
    const memberMap = new Map<string, Member>();

    Object.entries(rawStatuses).forEach(([rawKey, arr]) => {
      // "MESSAGE_DELIVERED|uuid" -> ["MESSAGE_DELIVERED", "uuid"]
      // "MESSAGE_DELIVERED"      -> ["MESSAGE_DELIVERED"]
      const [key, uuid] = rawKey.split('|');

      const obj = arr?.[0];

      // build status using titleMap as requested
      const status: MemberStatus = {
        id: titleMap[key]?.toLowerCase(),
        name: titleMap[key],
        time: obj?.actionTimetoken,
      };

      // member identity key (grouping key)
      const memberKey = uuid || '__channel__';

      // if member not yet created, create it
      if (!memberMap.has(memberKey)) {
        memberMap.set(memberKey, {
          customerName: (uuid ? uuid : channel?.channelName) || '',
          companyName: channel?.companyName || '',
          statuses: [status],
        });
      } else {
        // member already exists → append status
        memberMap.get(memberKey)!.statuses.push(status);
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
          <React.Fragment key={`${member.customerName}-${index}`}>
            <div className="chat-action-message-info-insight-details-item">
              {/* Member identity */}
              <div className="insight-details-row-1">
                <Avatar id="" size="small" title={member.customerName} />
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

              {/* Status list for this member */}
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
