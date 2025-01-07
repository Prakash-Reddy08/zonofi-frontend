import React from 'react';
import Icon from 'react-native-easy-icon';
import './member-action-button.scss';
import { SHARED_SVGS } from '@zonofi/shared';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
interface MemberActionButtonProps {
  isAdded: boolean;
  disable?: boolean;
  onToggle: (isAdding: boolean) => void;
}
export const MemberActionButton: React.FC<MemberActionButtonProps> = ({
  isAdded,
  disable = false,
  onToggle,
}) => {
  return (
    <div className="action-wrapper">
      <button
        onClick={() => {
          if (disable) return;
          onToggle(!isAdded);
        }}
        disabled={disable}
        className={`action-btn primary-font-semibold ${
          disable ? 'disabled' : ''
        } ${!isAdded ? 'color-primary' : 'color-danger'}`}
      >
        <span>
          {!isAdded ? (
            <img src={SHARED_SVGS.AddCircleIconBlue} />
          ) : (
            <COMMS_SVGS.RedCircleMinus height={20} width={20} />
          )}
        </span>
        <span>{isAdded ? 'Remove' : 'Add'}</span>
      </button>
    </div>
  );
};
