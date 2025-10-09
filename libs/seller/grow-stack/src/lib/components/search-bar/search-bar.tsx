import React from 'react';
import './search-bar.scss';
import { SHARED_SVGS } from '@zonofi/shared';
import {
  dispatch,
  getSearchKey,
  updateSearchKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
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
  leftIcon = <SHARED_SVGS.Search color="#000000" width={20} height={20} />,
  handleClick = (e) => {},
  handleFocus = (e) => {},
  handleClear = (e) => {},
  handleEnterPress = (e) => {},
  className = '',
}) => {
  const searchKey = useAppSelector(getSearchKey);

  return (
    <div className="search-bar-with-cancel">
      <div className={clsx('search-bar', className)}>
        {isString(leftIcon) ? (
          <span style={{ display: 'flex' }}>
            <img src={leftIcon} alt="" onClick={onLeftClick} color="#000000" />
          </span>
        ) : (
          <div onClick={onLeftClick} style={{ display: 'flex' }}>
            {leftIcon}
          </div>
        )}
        <input
          type="text"
          className="search-input primary-font-regular"
          placeholder={placeholderText}
          value={searchKey}
          onChange={(e) => dispatch(updateSearchKey(e.target.value))}
          inputMode="search"
          onClick={handleClick}
          onFocus={handleFocus}
          onKeyDown={handleEnterPress}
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
      </div>
      {cancelButton}
    </div>
  );
};
