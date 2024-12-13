import React from 'react';
import './segment-actions-footer.scss';
import Icon from 'react-native-easy-icon';

interface SegmentActionsFooterProps {
  selectedCount: number;
  onClearSelection: () => void;
  onClose: () => void;
  primaryBtnAction: () => void;
  hideCloseButton?: boolean;
}

export const SegmentActionsFooter: React.FC<SegmentActionsFooterProps> = ({
  selectedCount,
  onClearSelection,
  onClose,
  primaryBtnAction,
  hideCloseButton = false,
}) => {
  return (
    <div className="customer-selection-bar font-primary-regular">
      <div className="left">
        <span className="customer-info">
          {selectedCount} Customers Selected
        </span>
        <button className="clear-selection" onClick={onClearSelection}>
          Clear Selection
        </button>
      </div>
      <div className="right">
        {!hideCloseButton && (
          <button className="close-btn btn" onClick={onClose}>
            Close{' '}
            <Icon name="close" type="antdesign" size={20} color="#dd360c" />
          </button>
        )}
        <button className="select-segments-btn btn" onClick={primaryBtnAction}>
          Select Segments{' '}
          <Icon name="arrowright" type="antdesign" size={20} color="#ffffff" />
        </button>
      </div>
    </div>
  );
};
