import React, { ReactNode, useState } from 'react';
import { SVGS } from '../../assets';
import './search-with-filter.scss';
import { dispatch, updateSearchKey } from '@zonofi/zono-money-store';

interface SearchWithFilterProps {
  searchElement: (cancelBtn?: JSX.Element) => ReactNode;
  filterElement: ReactNode;
  onSearchCancel?: () => void;
}

export const SearchWithFilter: React.FC<SearchWithFilterProps> = ({
  searchElement,
  filterElement,
  onSearchCancel,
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
    <div className="search-and-filter">
      {!searchActive && (
        <button className="search-button" onClick={() => setSearchActive(true)}>
          <img src={SVGS.SearchIcon} alt="search" />
        </button>
      )}
      {searchActive ? searchElement(CancelBtn) : filterElement}
    </div>
  );
};
