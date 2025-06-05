import React from 'react';
import Icon from 'react-native-easy-icon';
import './member-action-button.scss';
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
            <Icon
              type="antdesign"
              name="plus"
              color={disable ? '#BFBFBF' : '#32A7E8'}
            />
          ) : (
            <Icon type="antdesign" name="minuscircleo" color={'#DD360C'} />
          )}
        </span>
        <span>{isAdded ? 'Remove' : 'Add'}</span>
      </button>
    </div>
  );
};
