import React, { ReactNode } from 'react';
import { ChipFilterItem } from './chip-filter-item';
import './chip-filter.scss';
import { ChipFilterSection } from '../../types';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import { SearchBar } from '../search-bar';
import { ReactComponent as BackIcon } from '@zonofi/svg-icons/arrow_left.svg';
import { SearchConfig } from '../../constants';
import {
  APP_TYPE,
  dispatch,
  getAppState,
  updateSearchKey,
  useAppSelector,
} from '@zonofi/zono-money-store';

interface ChipFiltersProps {
  sections: (ChipFilterSection | JSX.Element)[];
  startElement?: ReactNode;
  chipFilterStyles?: React.CSSProperties;
  setShowSearch?: (val: boolean) => void;
  search?: SearchConfig;
}

export const ChipFilters: React.FC<ChipFiltersProps> = ({
  sections,
  startElement,
  chipFilterStyles = {} as React.CSSProperties,
  setShowSearch = () => {},
  search = {} as SearchConfig,
}) => {
  const appState = useAppSelector(getAppState);
  if (sections?.length === 0) return null;

  const {
    showWindow: showSearchWindow = false,
    setShowWindow: setShowSearchWindow,
    placeholderText = 'Search',
    onSearchAction,
    customElement: searchElement,
    results: searchResults,
    enabled: showSearch = false,
  } = search;

  const handleSearchEvent =
    (callback: () => void) => (e: React.SyntheticEvent) => {
      e.preventDefault();
      callback();
    };

  const handleEnterPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      onSearchAction?.();
    }
  };

  return (
    <div className="chip-filters" style={{ ...chipFilterStyles }}>
      {startElement}
      {appState === APP_TYPE.FIELDS_OPS && (
        <div className={`chip-filters-search ${showSearch ? 'active' : ''}`}>
          {!showSearch ? (
            <SearchIcon
              color="#000000"
              onClick={() => {
                setShowSearch(true);
              }}
            />
          ) : searchElement ? (
            searchElement
          ) : (
            <SearchBar
              leftIcon={<BackIcon color="#000" />}
              placeholderText={placeholderText}
              onLeftClick={onSearchAction}
              handleFocus={handleSearchEvent(() => setShowSearchWindow?.(true))}
              handleClick={handleSearchEvent(() => setShowSearchWindow?.(true))}
              handleClear={handleSearchEvent(() => {
                dispatch(updateSearchKey(''));
                setShowSearchWindow?.(true);
              })}
              handleEnterPress={handleEnterPress}
            />
          )}
        </div>
      )}
      {appState === APP_TYPE.FIELDS_OPS && showSearchWindow && searchResults}
      {!showSearch &&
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
    </div>
  );
};
