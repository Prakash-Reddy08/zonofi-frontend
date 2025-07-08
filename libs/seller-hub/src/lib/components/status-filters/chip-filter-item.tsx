import React from 'react';

export interface ChipDataItem {
  id: string;
  value: string;
  selected: boolean;
}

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
      <span className="font-medium">{value}</span>
    </button>
  );
};
