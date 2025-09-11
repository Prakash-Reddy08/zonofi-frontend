import { SHARED_SVGS } from '@zonofi/shared';
import React, { useCallback } from 'react';
import './grow-dashboard-customer-conversation.scss';
import { TAGS_MAP, TagsKey, TagsIcon } from './constants';
import { camelCase, startCase } from 'lodash';
import {
  ConversationStatusGroup,
  getConversationStatusMap,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { titleTruncate } from '@zonofi/common';
import { GetStatus } from '../components';

interface GrowDashboardCustomerConversationProps {
  gist: string;
  status: string;
  tags: string[];
  assignedTo: {
    teamMemberName: string;
    teamMemberId: string;
  }[];
  lastMessagedAt: string;
}
const findTagType = (tag: string): TagsKey => {
  return (
    (Object.entries(TAGS_MAP).find(([_, values]) =>
      values.includes(tag)
    )?.[0] as TagsKey) ?? 'custom'
  );
};
export const StatusClassMap: Record<string, string> = {
  [ConversationStatusGroup.OPEN]: 'open',
  [ConversationStatusGroup.INPROGRESS]: 'in-progress',
  [ConversationStatusGroup.CLOSED]: 'closed',
};
function timeAgo(date: Date | string | number): string {
  const now = new Date().getTime();
  const past = new Date(date).getTime();
  const diff = Math.floor((now - past) / 1000); // seconds

  if (diff < 60) return `${diff}s`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h`;
  if (diff < 2592000) return `${Math.floor(diff / 86400)}d`;
  if (diff < 31104000) return `${Math.floor(diff / 2592000)}mo`;
  return `${Math.floor(diff / 31104000)}y`;
}

// Example:
console.log(timeAgo(Date.now() - 60 * 1000)); // "1m"
console.log(timeAgo(Date.now() - 2 * 24 * 60 * 60 * 1000)); // "2d"

export const GrowDashboardCustomerConversation: React.FC<
  GrowDashboardCustomerConversationProps
> = ({ gist, status, tags, assignedTo, lastMessagedAt }) => {
  const statusMap = useAppSelector(getConversationStatusMap);

  const findStatusCategory = useCallback(
    (status: string): ConversationStatusGroup => {
      return (Object.entries(statusMap).find(([_, values]) =>
        values.includes(status)
      )?.[0] ?? ConversationStatusGroup.OPEN) as ConversationStatusGroup;
    },
    [statusMap]
  );
  const statusClassName = StatusClassMap[findStatusCategory(status)];

  return (
    <div className="grow-dashboard-customer-conversation">
      <img src={SHARED_SVGS.ChatGrey} alt="" width={16} />
      <div className="grow-dashboard-customer-conversation-right">
        <div className="grow-dashboard-customer-conversation-right-top primary-font-regular">
          {gist}
        </div>
        <div className="grow-dashboard-customer-conversation-right-middle">
          {lastMessagedAt && (
            <div className="last-messaged-at primary-font-regular">
              <img src={SHARED_SVGS.ClockIconGrey} alt="" width={12} />
              {timeAgo(lastMessagedAt)}
            </div>
          )}
          <div className={`status-details ${statusClassName}`}>
            <div className={`marker ${statusClassName}`} />
            {startCase(status)}
          </div>
          {assignedTo?.length > 0 && (
            <div className="assignee-details">
              <SHARED_SVGS.UserFilledComponent color="#249F6C" />
              {`${titleTruncate(assignedTo?.[0]?.teamMemberName, 20)}${
                assignedTo.length - 1 > 0 ? ` + ${assignedTo.length - 1}` : ''
              }`}
            </div>
          )}
        </div>
        <div className="grow-dashboard-customer-conversation-right-bottom">
          {tags.map((x, idx) => {
            const tagKey = findTagType(x);
            return (
              <div
                className={`conversation-tags-${tagKey} font-semibold`}
                key={idx}
              >
                {TagsIcon[tagKey]} {startCase(camelCase(x))}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
