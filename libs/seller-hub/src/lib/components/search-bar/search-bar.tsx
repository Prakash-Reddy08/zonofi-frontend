import React from 'react';
import './search-bar.scss';
import { TouchableOpacity, View } from '../../common';
import { SVGS } from '../../assets';
import {
  dispatch,
  getSearchKey,
  updateSearchKey,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { ReactComponent as CrossIcon } from '@zonofi/svg-icons/cross-icon.svg';
import { isEmpty, isString } from 'lodash';
import clsx from 'clsx';

interface SearchBarProps {
  placeholderText: string;
  cancelButton?: JSX.Element;
  onLeftClick?: () => void;
  leftIcon?: string | JSX.Element;
  handleClick?: (e: React.MouseEvent<HTMLInputElement, MouseEvent>) => void;
  handleFocus?: (e: React.FocusEvent<HTMLInputElement, Element>) => void;
  handleClear?: (e: React.MouseEvent<SVGSVGElement, MouseEvent>) => void;
  handleEnterPress?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  className?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  placeholderText = '',
  cancelButton,
  onLeftClick,
  leftIcon = SVGS.SearchIcon,
  handleClick = (e) => {},
  handleFocus = (e) => {},
  handleClear = (e) => {},
  handleEnterPress = (e) => {},
  className = '',
}) => {
  const searchKey = useAppSelector(getSearchKey);

  return (
    <div className="search-bar-with-cancel">
      <View className={clsx('search-bar', className)}>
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
          onClick={handleClick}
          onFocus={handleFocus}
          onKeyDown={handleEnterPress}
          autoFocus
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
            className="cross-icon"
          />
        )}
      </View>
      {cancelButton}
    </div>
  );
};
