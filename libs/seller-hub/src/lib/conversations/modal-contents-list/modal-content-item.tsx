import React from 'react';
import { ModalContentItemData } from '../../types';

interface ModalContentItemProps extends ModalContentItemData {
  showSelection: boolean;
  showDivider: boolean;
}

export const ModalContentItem: React.FC<ModalContentItemProps> = ({
  icon,
  description,
  onPress,
  showDivider,
  showSelection,
  title,
}) => {
  return (
    <div className="modal-contents-list-item" onClick={onPress}>
      <div className="item-contents">
        {icon}
        <div
          className={`item-contents-info ${showDivider ? 'item-divider' : ''}`}
        >
          <div className="item-contents-info-title">{title}</div>
          {description && (
            <div className="item-contents-info-description">{description}</div>
          )}
        </div>
      </div>
    </div>
  );
};
