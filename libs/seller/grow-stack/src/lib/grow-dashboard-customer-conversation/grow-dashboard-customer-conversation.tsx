import { SHARED_SVGS } from '@zonofi/shared';
import React, { useCallback } from 'react';
import './grow-dashboard-customer-conversation.scss';
import { TagsIcon } from './constants';
import { camelCase, startCase } from 'lodash';
import {
  ConversationStatusGroup,
  getConversationStatusMap,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { titleTruncate } from '@zonofi/common';
import {
  findTagType,
  StatusClassMap,
  StatusDisplayMap,
  timeAgo,
} from '../helpers';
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
      <img src={SHARED_SVGS.ChatGrey} alt="" width={20} height={20} />
      <div className="grow-dashboard-customer-conversation-right">
        <div className="grow-dashboard-customer-conversation-right-top primary-font-regular seller-font-size-regular">
          {startCase(gist) || 'NA'}
        </div>
        <div className="grow-dashboard-customer-conversation-right-middle">
          {lastMessagedAt && (
            <div className="last-messaged-at primary-font-semibold seller-font-size-small">
              <img src={SHARED_SVGS.ClockIconGrey} alt="" width={14} />
              {timeAgo(lastMessagedAt)}
            </div>
          )}
          <div
            className={`status-details ${statusClassName} primary-font-semibold seller-font-size-small`}
          >
            <div className={`marker ${statusClassName}`} />
            {StatusDisplayMap[findStatusCategory(startCase(status))]}
          </div>
          {assignedTo?.length > 0 && (
            <div className="assignee-details primary-font-semibold seller-font-size-small">
              <SHARED_SVGS.UserFilledComponent color="#249F6C" />
              {`${titleTruncate(assignedTo?.[0]?.teamMemberName, 20)}${
                assignedTo.length - 1 > 0 ? ` + ${assignedTo.length - 1}` : ''
              }`}
            </div>
          )}
        </div>
        {tags?.length > 0 && (
          <div className="grow-dashboard-customer-conversation-right-bottom">
            {tags.map((x, idx) => {
              const tagKey = findTagType(x);
              return (
                <div
                  className={`conversation-tags-${tagKey} primary-font-semibold seller-font-size-small`}
                  key={idx}
                >
                  {TagsIcon[tagKey]} {startCase(camelCase(x))}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
