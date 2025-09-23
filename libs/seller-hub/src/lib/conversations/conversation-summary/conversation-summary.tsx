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
import { ReactComponent as PlusCircle } from '@zonofi/svg-icons/plus-circle.svg';
import { TagsIcon, TagsKey } from '../contstants';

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
      <div className="conversation-summary-tags">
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
        <div
          className="conversation-summary-tags-each conversation-summary-add-tag font-semibold"
          onClick={onAddTag}
        >
          <PlusCircle />
          Add Tag
        </div>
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
