import React, { ReactNode, useState } from 'react';
import { SVGS } from '../../assets';
import './search-with-filter.scss';
import {
  dispatch,
  OrderSearchParameter,
  updateSearchKey,
} from '@zonofi/zono-money-store';
import { View } from '../../common';
import { OrderSearchResult } from '../../order';

interface SearchWithFilterProps {
  searchElement: (cancelBtn?: JSX.Element) => ReactNode;
  filterElement: ReactNode;
  onSearchCancel?: () => void;
  searchResults?: any[];
  searchParameter?: OrderSearchParameter | undefined;
  onUpdateSearchParameter?:
    | ((paramId: string, value: string, updateSearchValue?: string) => void)
    | undefined;
}

export const SearchWithFilter: React.FC<SearchWithFilterProps> = ({
  searchElement,
  filterElement,
  onSearchCancel,
  searchResults,
  searchParameter = undefined,
  onUpdateSearchParameter = undefined,
}) => {
  const [searchActive, setSearchActive] = useState(false);
  const CancelBtn = (
    <div
      className="font-medium cancel-text"
      onClick={() => {
        onSearchCancel?.();
        dispatch(updateSearchKey(''));
        setSearchActive(false);
      }}
    >
      Cancel
    </div>
  );

  return (
    <View className="search-and-filter">
      <View className="search-and-filter-container">
        {!searchActive && (
          <button
            className="search-button"
            onClick={() => setSearchActive(true)}
          >
            <img src={SVGS.SearchIcon} alt="search" />
          </button>
        )}
        {searchActive ? searchElement(CancelBtn) : filterElement}
      </View>
      {searchResults &&
        searchResults.length > 0 &&
        searchParameter?.parameterId !== 'searchKeyword' && (
          <OrderSearchResult
            searchResults={searchResults}
            searchParameter={searchParameter}
            onUpdateSearchParameter={onUpdateSearchParameter}
          />
        )}
    </View>
  );
};
