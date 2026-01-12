import React from 'react';
import './conversation-summary.scss';
import {
  ConversationData,
  ConversationStatusGroup,
} from '@zonofi/zono-money-store';
import { StatusClassMap } from '../hooks/get-conversation-list';
import { startCase } from 'lodash';
import { CommonButton } from '../../components';
import { SVGS } from '../../assets';
import { TagsKey } from '../contstants';
import { ConversationTags } from '../conversation-tags/conversation-tags';

interface ConversationSummaryProps extends ConversationData {
  onAssignTeamMember: () => void;
  findStatusCategory: (status: string) => ConversationStatusGroup;
  findTagType: (tag: string) => TagsKey;
  onAddTag: () => void;
}

export const ConversationSummary: React.FC<ConversationSummaryProps> = ({
  onAssignTeamMember,
  findStatusCategory,
  findTagType,
  onAddTag,
  status,
  metadata,
  summary,
  customerLifeCyclePaths = [],
}) => {
  const { assignedTo = [], tags = [] } = metadata ?? {};

  return (
    <div className="conversation-summary font-semibold">
      <div
        className={`conversation-status status-details ${status.toLowerCase()}`}
      >
        {startCase(status)}
      </div>
      <div className="conversation-summary-divider" />
      {summary && (
        <div className="conversation-summary-summary font-bold">{summary}</div>
      )}
      <div className="conversation-summary-tags">
        <ConversationTags
          customerLifeCyclePaths={customerLifeCyclePaths}
          tags={tags}
          findTagType={findTagType}
          visibleCount={tags.length}
          onAddTag={onAddTag}
        />
      </div>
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
