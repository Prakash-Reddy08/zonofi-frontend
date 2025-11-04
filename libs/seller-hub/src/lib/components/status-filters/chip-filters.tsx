import React, { ReactNode } from 'react';
import { ChipFilterItem } from './chip-filter-item';
import './chip-filter.scss';
import { ChipFilterSection } from '../../types';

interface ChipFiltersProps {
  sections: (ChipFilterSection | JSX.Element)[];
  startElement?: ReactNode;
}

export const ChipFilters: React.FC<ChipFiltersProps> = ({
  sections,
  startElement,
}) => {
  console.log('sections : ', sections);
  if (sections?.length === 0) return null;

  return (
    <div className="chip-filters">
      {startElement}
      {sections.map((section, index) => {
        // If it's a valid React element, just render it
        if (React.isValidElement(section)) {
          return <React.Fragment key={index}>{section}</React.Fragment>;
        }

        // Otherwise treat it as ChipFilterSection
        const { items, onItemPress } = section as ChipFilterSection;
        return (
          <React.Fragment key={index}>
            {items.map((item) => (
              <ChipFilterItem
                key={item.id}
                {...item}
                onPress={() => onItemPress(item)}
              />
            ))}
            {index !== sections.length - 1 && (
              <div className="section-divider" />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};
