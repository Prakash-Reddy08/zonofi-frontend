import React, { ReactNode } from 'react';
import { ChipFilterItem } from './chip-filter-item';
import './chip-filter.scss';
import { ChipFilterSection } from '../../types';

interface ChipFiltersProps {
  sections: (ChipFilterSection | JSX.Element)[];
  startElement?: ReactNode;
  chipFilterStyles?: React.CSSProperties;
}

export const ChipFilters: React.FC<ChipFiltersProps> = ({
  sections,
  startElement,
  chipFilterStyles = {} as React.CSSProperties,
}) => {
  console.log('sections : ', sections);
  if (sections?.length === 0) return null;

  return (
    <div className="chip-filters" style={{ ...chipFilterStyles }}>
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
