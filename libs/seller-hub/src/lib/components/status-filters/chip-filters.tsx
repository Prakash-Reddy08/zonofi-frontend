import React, { ReactNode } from 'react';
import { ChipFilterItem } from './chip-filter-item';
import './chip-filter.scss';
import { ChipFilterSection } from '../../types';
import { SearchComponent } from '../search/search';

interface ChipFiltersProps {
  sections: (ChipFilterSection | JSX.Element)[];
  startElement?: ReactNode;
  chipFilterStyles?: React.CSSProperties;
  setShowSearch?: (val: boolean) => void;
  search?: SearchComponent;
  filter?: { icon: React.ReactNode };
}

export const ChipFilters: React.FC<ChipFiltersProps> = ({
  sections,
  startElement,
  chipFilterStyles = {} as React.CSSProperties,
  search,
  filter = undefined,
}) => {
  if (sections?.length === 0) return null;

  console.log('searchInChipFilters : ', search);

  const searchInput = search?.searchInput;
  const searchResult = search?.searchResult;

  return (
    <div className="chip-filters" style={{ ...chipFilterStyles }}>
      {startElement}
      {searchInput && searchInput?.component}
      {((searchInput && !searchInput?.state?.showSearch) || !searchInput) &&
        sections.map((section, index) => {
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
      {(!searchInput || (searchInput && searchInput?.state?.showSearch)) &&
        filter &&
        filter.icon}
      {searchResult &&
        searchResult?.state?.showSearchWindow &&
        searchResult?.component}
    </div>
  );
};
