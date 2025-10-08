import React from 'react';
import { ModalContentItemData } from '../types';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import RadioButtonCheckedIcon from '@mui/icons-material/RadioButtonChecked';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import {
  TeamMemberRoleDrawerDisplay,
  UpdateConversationAssigneeType,
} from '@zonofi/seller-rtk-store';
import { ZoSelect } from '@zonofi/zo-components';
import { SHARED_SVGS } from '@zonofi/shared';

interface ModalContentItemProps extends ModalContentItemData {
  showSelection: boolean;
  showDivider: boolean;
  showArrow: boolean;
  selectedTeamMemberType?: { id: string; type: UpdateConversationAssigneeType };
  setSelectedTeamMemberType?: ({
    id,
    type,
  }: {
    id: string;
    type: UpdateConversationAssigneeType;
  }) => void;
}

export const ModalContentItem: React.FC<ModalContentItemProps> = ({
  icon,
  description,
  onPress,
  showDivider,
  showSelection,
  showArrow,
  title,
  type,
  isSelected,
  selectedTeamMemberType,
  setSelectedTeamMemberType = () => {},
}) => {
  const selectTeamMemberRoleOptions = [
    {
      label: TeamMemberRoleDrawerDisplay[UpdateConversationAssigneeType.ASSIGN],
      icon: SHARED_SVGS.TeamMemberOwner,
      value: UpdateConversationAssigneeType.ASSIGN,
    },
    {
      label:
        TeamMemberRoleDrawerDisplay[UpdateConversationAssigneeType.WATCHER],
      value: UpdateConversationAssigneeType.WATCHER,
      icon: SHARED_SVGS.blackEyeSvg,
    },
  ];
  return (
    <div
      className={`modal-contents-list-item ${isSelected ? 'selected' : ''}`}
      onClick={onPress}
    >
      {showSelection &&
        (isSelected ? (
          <RadioButtonCheckedIcon className="checked-radio-icon" />
        ) : (
          <RadioButtonUncheckedIcon className="unchecked-radio-icon" />
        ))}
      <div className="item-contents">
        {icon}
        <div
          className={`item-contents-info ${showDivider ? 'item-divider' : ''}`}
        >
          <div className="item-contents-info-title primary-font-semibold">
            {title}
          </div>
          {description && (
            <span className="item-contents-info-description primary-font-regular">
              {description}
            </span>
          )}
        </div>
        {isSelected && (
          <ZoSelect
            options={selectTeamMemberRoleOptions}
            onSelectValue={(val) =>
              val &&
              setSelectedTeamMemberType({
                id: title,
                type: val as UpdateConversationAssigneeType,
              })
            }
            placeholder="Select"
            value={type}
            renderValue={(val) => (
              <span
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  fontSize: '12px',
                  lineHeight: '16px',
                  color: '#262626',
                }}
              >
                {TeamMemberRoleDrawerDisplay[
                  val as UpdateConversationAssigneeType
                ] || 'Select'}
              </span>
            )}
            customZoContainerStyle={{
              width: '100px',
              borderRadius: '4px',
              backgroundColor: '#F5F5F5',
            }}
            selectInputStyle={{
              padding: '4px 8px',
            }}
            placeHolderStyles={{
              color: '#262626',
              fontSize: '12px',
              lineHeight: '16px',
            }}
            customInputStyle={{}}
          />
        )}
      </div>
      {showArrow && <ArrowForwardIosIcon sx={{ color: '#262626' }} />}
    </div>
  );
};
