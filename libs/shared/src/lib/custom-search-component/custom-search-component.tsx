import React, { useState } from 'react';
import './custom-search-component.scss';
import { SHARED_SVGS } from '../assets';
import { CustomSvg } from '../custom-svg/custom-svg';
import { Hoverable } from '../hoverable/hoverable';
import { Tooltip } from '../tool-tip/tool-tip';
import { globalStyles } from '../styles/global-style';

import {
  dispatch,
  getSearchActive,
  updateSearchActive,
  updateSearchActiveScreen,
  updateSearchKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

interface CustomSearchComponentProps {
  handleKeyEnter: (val: string) => void;
  placeholderText: string;
  searchActiveScreen: string;
}

export const CustomSearchComponent: React.FC<CustomSearchComponentProps> = ({
  handleKeyEnter,
  placeholderText,
  searchActiveScreen,
}) => {
  const [query, setQuery] = useState<string>('');
  const isSearchOpen = useAppSelector(getSearchActive);

  const handleClear = () => {
    setQuery('');
    handleKeyEnter('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleKeyEnter(query);
    }
  };

  return isSearchOpen ? (
    <div className="custom-search-component">
      <img src={SHARED_SVGS.searchIcon} style={{ width: 24 }} />
      <input
        type="text"
        placeholder={placeholderText}
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          dispatch(updateSearchKey(e.target.value));
        }}
        onKeyDown={handleKeyDown}
      />
      <img
        src={SHARED_SVGS.SearchEnter}
        alt="search-enter"
        style={{ marginRight: 4 }}
      />
      <div
        style={{ cursor: 'pointer', ...globalStyles.mL4 }}
        onClick={() => {
          handleClear();
          dispatch(updateSearchActive(false));
          dispatch(updateSearchKey(''));
        }}
      >
        <CustomSvg
          svg={SHARED_SVGS.CrossIconComponent}
          colors={{
            fill: '#DD360C',
          }}
          height={14}
          width={14}
        />
      </div>
    </div>
  ) : (
    <Hoverable>
      {(isHovered) => (
        <Tooltip title="Search">
          <div
            style={{
              backgroundColor: isHovered ? '#EBF6FD' : 'transparent',
              borderRadius: 4,
              padding: 5,
              justifyContent: 'center',
              alignItems: 'center',
              display: 'flex',
              cursor: 'pointer',
            }}
            onClick={() => {
              dispatch(updateSearchActive(true));
              dispatch(updateSearchActiveScreen(searchActiveScreen));
            }}
          >
            <CustomSvg
              svg={SHARED_SVGS.searchIconComponent}
              colors={{
                fill: isHovered ? '#32A7E8' : '#262626',
              }}
              height={28}
              width={28}
            />
          </div>
        </Tooltip>
      )}
    </Hoverable>
  );
};
