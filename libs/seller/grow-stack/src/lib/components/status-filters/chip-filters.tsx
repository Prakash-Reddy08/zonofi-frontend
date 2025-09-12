import React from 'react';
import { ChipFilterItem } from './chip-filter-item';
import './chip-filter.scss';
import { ChipFilterSection } from '../../grow-customer-conversations/types';

interface ChipFiltersProps {
  sections: ChipFilterSection[];
}

export const ChipFilters: React.FC<ChipFiltersProps> = ({ sections }) => {
  return sections.length > 0 ? (
    <div className="chip-filters">
      {sections.map(({ items, onItemPress }, index) => (
        <React.Fragment key={index}>
          {items.map((item) => (
            <ChipFilterItem
              key={item.id}
              {...item}
              onPress={() => onItemPress(item)}
            />
          ))}
          {index !== sections.length - 1 && <div className="section-divider" />}
        </React.Fragment>
      ))}
    </div>
  ) : null;
};
