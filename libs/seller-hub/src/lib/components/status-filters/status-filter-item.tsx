import React from 'react';

export interface FilterItem {
  id: string;
  value: string;
  selected: boolean;
}

interface StatusFilterItemProps extends FilterItem {
  onPress: () => void;
}

export const StatusFilterItem: React.FC<StatusFilterItemProps> = ({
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
