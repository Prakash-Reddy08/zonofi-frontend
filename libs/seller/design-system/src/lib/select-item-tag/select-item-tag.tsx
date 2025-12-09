import React from 'react';
import './select-item-tag.scss';

interface SelectItemTagProps {
  totalCount: number;
  count: number;
  text: string;
  onClearAction: () => void;
  isSelectedAll?: boolean;
  variant: string;
}

export const SelectItemTag: React.FC<SelectItemTagProps> = ({
  totalCount,
  text,
  onClearAction,
  count,
  isSelectedAll,
  variant,
}) => {
  return (
    <div className="select-item-tag-continer">
      <span className="select-item-tag-continer-text primary-font-regular">
        <span>All</span> <strong>{isSelectedAll ? totalCount : count}</strong>{' '}
        {text}
      </span>
      <span
        className="select-item-tag-continer-button primary-font-regular"
        onClick={onClearAction}
      >
        {isSelectedAll
          ? 'Clear Selection'
          : `Select all ${totalCount} ${variant}`}
      </span>
    </div>
  );
};
