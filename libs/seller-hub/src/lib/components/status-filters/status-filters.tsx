import React from 'react';
import { FilterItem, StatusFilterItem } from './status-filter-item';
import './status-filter.scss';

interface StatusFiltersProps {
  items: FilterItem[];
  onItemPress: (item: FilterItem) => void;
}

export const StatusFilters: React.FC<StatusFiltersProps> = ({
  items,
  onItemPress,
}) => {
  return items.length > 0 ? (
    <div className="status-filters">
      {items.map((item) => (
        <StatusFilterItem
          key={item.id}
          {...item}
          onPress={() => onItemPress(item)}
        />
      ))}
    </div>
  ) : null;
};
