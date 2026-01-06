import React, { CSSProperties } from 'react';
import './bottom-modal.scss';
import { TouchableOpacity } from '../../common';
import { Divider } from '../divider';
import { CommonButton } from '../button';
import { DividerColorVariant } from '../../constants';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import { dispatch, updateSearchKey } from '@zonofi/zono-money-store';

export interface BottomModalProps {
  isVisible?: boolean;
  title?: string;
  leftText?: string;
  onLeftAction?: () => void;
  children: React.ReactNode;
  dividerColor?: DividerColorVariant;
  rightText?: string;
  showDivider?: boolean;
  onRightAction?: () => void;
  bottomButton?: string;
  onBottomAction?: () => void;
  showHeader?: boolean;
  modalContainerStyles?: CSSProperties;
  modalChildrenStyles?: CSSProperties;
  footerStyle?: CSSProperties;
  showSearch?: boolean;
  searchPlaceholder?: string;
}

export const BottomModal: React.FC<BottomModalProps> = ({
  isVisible = false,
  showHeader = true,
  title = '',
  leftText = '',
  onLeftAction = () => {},
  children,
  rightText,
  showDivider = true,
  onRightAction,
  dividerColor = DividerColorVariant.DEFAULT,
  bottomButton = '',
  onBottomAction,
  modalContainerStyles = {},
  modalChildrenStyles = {},
  footerStyle = {},
  showSearch = false,
  searchPlaceholder = 'Search',
}) => {
  if (!isVisible) return null;

  return (
    <>
      <div className={'modal-overlay'} onClick={onLeftAction} />
      <div className={`modal-container`} style={modalContainerStyles}>
        <div className="modal-container-bar" onClick={onLeftAction} />
        {/* Top Header component */}
        {showHeader && (
          <div className="modal-header-view">
            <TouchableOpacity
              onPress={() => {
                onLeftAction?.();
              }}
            >
              <span className="modal-header-view-text font-semibold">
                {leftText}
              </span>
            </TouchableOpacity>

            <span className="modal-header-view-title font-semibold">
              {title}
            </span>

            {rightText ? (
              <TouchableOpacity onPress={onRightAction}>
                <span className="modal-header-view-text font-semibold">
                  {rightText}
                </span>
              </TouchableOpacity>
            ) : (
              <div style={{ width: 30 }} />
            )}
          </div>
        )}

        {showSearch && (
          <div className="modal-header-search">
            <SearchIcon />
            <div className="modal-header-search-divider" />
            <input
              type="text"
              placeholder={searchPlaceholder}
              className="modal-header-search-input"
              onChange={(e) => dispatch(updateSearchKey(e.target.value))}
            />
          </div>
        )}

        {showDivider && <Divider colorVariant={dividerColor} />}

        {/* Children component */}
        <div className="modal-container-component" style={modalChildrenStyles}>
          {children}
        </div>

        {/* Bottom button component */}
        {bottomButton && (
          <div className="modal-container-bottom-view" style={footerStyle}>
            <CommonButton
              text={bottomButton}
              onPress={() => onBottomAction?.()}
            />
          </div>
        )}
      </div>
    </>
  );
};
