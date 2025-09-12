import React from 'react';
import { ChipDataItem } from '../../grow-customer-conversations/types';

interface ChipFilterItemProps extends ChipDataItem {
  onPress: () => void;
}

export const ChipFilterItem: React.FC<ChipFilterItemProps> = ({
  selected,
  onPress,
  value,
}) => {
  return (
    <button
      type="button"
      className={`filter-item${selected ? ' selected' : ''}`}
      onClick={onPress}
      disabled={selected}
    >
      <span
        className={`filter-item-text primary-font-${
          selected ? 'semibold' : 'regular'
        } seller-font-size-regular`}
      >
        {value}
      </span>
    </button>
  );
};
