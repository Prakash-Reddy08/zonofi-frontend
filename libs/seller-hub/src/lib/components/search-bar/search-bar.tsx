import React, { useEffect } from 'react';
import './search-bar.scss';
import { TouchableOpacity, View } from '../../common';
import { SVGS } from '../../assets';
import { useLocation } from 'react-router-dom';
import {
  dispatch,
  getSearchKey,
  removeSearchKey,
  updateSearchKey,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { ReactComponent as CrossIcon } from '@zonofi/svg-icons/cross-icon.svg';
import { isEmpty, isString } from 'lodash';

interface SearchBarProps {
  placeholderText: string;
  cancelButton?: JSX.Element;
  onLeftClick?: () => void;
  leftIcon?: string | JSX.Element;
  handleClick?: (e: any) => void;
  handleFocus?: (e: any) => void;
  handleClear?: (e: any) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  placeholderText = '',
  cancelButton,
  onLeftClick,
  leftIcon = SVGS.SearchIcon,
  handleClick = (e: any) => {},
  handleFocus = (e: any) => {},
  handleClear = (e: any) => {},
}) => {
  const searchKey = useAppSelector(getSearchKey);
  const location = useLocation();

  useEffect(() => {
    return () => {
      dispatch(removeSearchKey());
    };
  }, [location.pathname]);

  return (
    <div className="search-bar-with-cancel">
      <View className="search-bar">
        {isString(leftIcon) ? (
          <img src={leftIcon} alt="" onClick={onLeftClick} />
        ) : (
          <TouchableOpacity onPress={onLeftClick}>{leftIcon}</TouchableOpacity>
        )}
        <input
          type="text"
          className="search-input font-medium"
          placeholder={placeholderText}
          value={searchKey}
          onChange={(e) => dispatch(updateSearchKey(e.target.value))}
          inputMode="search"
          onClick={(e) => {
            console.log('Input clicked'); // Add this debug log
            handleClick(e);
          }}
          onFocus={(e) => {
            console.log('Input focused'); // Add this debug log
            handleFocus(e);
          }}
        />
        {!isEmpty(searchKey) && (
          <CrossIcon
            color="#000"
            onClick={(e) => {
              dispatch(updateSearchKey(''));
              handleClear(e);
            }}
            height={16}
            width={16}
          />
        )}
      </View>
      {cancelButton}
    </div>
  );
};
