import React from 'react';
import { ModalContentItemData } from '../types';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import RadioButtonCheckedIcon from '@mui/icons-material/RadioButtonChecked';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

interface ModalContentItemProps extends ModalContentItemData {
  showSelection: boolean;
  showDivider: boolean;
  showArrow: boolean;
}

export const ModalContentItem: React.FC<ModalContentItemProps> = ({
  icon,
  description,
  onPress,
  showDivider,
  showSelection,
  showArrow,
  title,
  isSelected,
}) => {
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
      </div>
      {showArrow && <ArrowForwardIosIcon sx={{ color: '#262626' }} />}
    </div>
  );
};
