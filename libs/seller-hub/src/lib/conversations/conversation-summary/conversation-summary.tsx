import React from 'react';
import './conversation-summary.scss';
import {
  ConversationData,
  ConversationStatusGroup,
} from '@zonofi/zono-money-store';
import { StatusClassMap } from '../hooks/get-conversation-list';
import { camelCase, startCase } from 'lodash';
import { CommonButton } from '../../components';
import { SVGS } from '../../assets';

interface ConversationSummaryProps extends ConversationData {
  onAssignTeamMember: () => void;
  findStatusCategory: (status: string) => ConversationStatusGroup;
}

export const ConversationSummary: React.FC<ConversationSummaryProps> = ({
  onAssignTeamMember,
  findStatusCategory,
  status,
  metadata,
  summary,
}) => {
  const { assignedTo = [], tags = [] } = metadata ?? {};

  const statusClassName = StatusClassMap[findStatusCategory(status)];

  return (
    <div className="conversation-summary font-semibold">
      <div className={`conversation-status status-details ${statusClassName}`}>
        {startCase(status)}
      </div>
      <div className="conversation-summary-divider" />
      {summary && (
        <div className="conversation-summary-summary font-bold">{summary}</div>
      )}
      {tags.length > 0 && (
        <div className="conversation-summary-tags">
          {tags.map((x, idx) => (
            <div
              className="conversation-summary-tags-each font-semibold"
              key={idx}
            >
              {startCase(camelCase(x))}
            </div>
          ))}
        </div>
      )}
      {assignedTo.length === 0 ? (
        <CommonButton
          text={'Assign Team Member'}
          onPress={onAssignTeamMember}
          buttonStyle="conversation-summary-assign-btn"
          startIcon={SVGS.PlusIcon}
          textStyle="assign-btn-text"
        />
      ) : (
        <span className="conversation-summary-assignee">
          <span className="conversation-summary-assignee-text">
            Assigned to
          </span>
          <span className="conversation-summary-assignee-names">
            {assignedTo.map(({ teamMemberName }) => teamMemberName).join(', ')}
          </span>
          <span
            className="conversation-summary-assignee-modify"
            onClick={onAssignTeamMember}
          >
            Modify
          </span>
        </span>
      )}
    </div>
  );
};
