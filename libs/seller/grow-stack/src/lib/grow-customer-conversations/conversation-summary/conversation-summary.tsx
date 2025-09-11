import React from 'react';
import './conversation-summary.scss';
import {
  ConversationData,
  ConversationStatusGroup,
} from '@zonofi/seller-rtk-store';
import { StatusClassMap } from '../hooks/get-conversation-list';
import { camelCase, startCase } from 'lodash';
import { SHARED_SVGS } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';

interface ConversationSummaryProps extends ConversationData {
  onAssignTeamMember: () => void;
  findStatusCategory: (status: string) => ConversationStatusGroup;
}

export const ConversationSummary: React.FC<ConversationSummaryProps> = ({
  onAssignTeamMember,
  findStatusCategory,
  status,
  metadata: { assignedTo = [], tags = [] },
  summary,
}) => {
  const statusClassName = StatusClassMap[findStatusCategory(status)];

  return (
    <div className="conversation-summary primary-font-semibold">
      <div className={`conversation-status status-details ${statusClassName}`}>
        {startCase(status)}
      </div>
      <div className="conversation-summary-divider" />
      {summary && (
        <div className="conversation-summary-summary primary-font-bold">
          {summary}
        </div>
      )}
      {tags.length > 0 && (
        <div className="conversation-summary-tags">
          {tags.map((x, idx) => (
            <div
              className="conversation-summary-tags-each primary-font-semibold"
              key={idx}
            >
              {startCase(camelCase(x))}
            </div>
          ))}
        </div>
      )}
      {assignedTo.length === 0 ? (
        <div
          className="conversation-summary-assignee-btn"
          onClick={onAssignTeamMember}
        >
          <img
            src={SHARED_SVGS.AssignTeamMemberBtn}
            width={20}
            height={20}
            alt="add team member btn"
          />
          <span className="primary-font-semibold seller-font-size-small">
            Assign Team Member
          </span>
        </div>
      ) : (
        <span className="conversation-summary-assignee">
          <span className="conversation-summary-assignee-text primary-font-regular">
            Assigned to
          </span>
          <span className="conversation-summary-assignee-names">
            {assignedTo.map(({ teamMemberName }) => teamMemberName).join(', ')}
          </span>
          <span
            className="conversation-summary-assignee-modify primary-font-regular"
            onClick={onAssignTeamMember}
          >
            Modify
          </span>
        </span>
      )}
    </div>
  );
};
