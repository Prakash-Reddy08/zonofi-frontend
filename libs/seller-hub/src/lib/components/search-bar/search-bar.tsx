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
}

export const SearchBar: React.FC<SearchBarProps> = ({
  placeholderText = '',
  cancelButton,
  onLeftClick,
  leftIcon = SVGS.SearchIcon,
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
        />
        {!isEmpty(searchKey) && (
          <CrossIcon
            color="#000"
            onClick={() => dispatch(updateSearchKey(''))}
            height={16}
            width={16}
          />
        )}
      </View>
      {cancelButton}
    </div>
  );
};
