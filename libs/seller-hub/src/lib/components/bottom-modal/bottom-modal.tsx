import React, { CSSProperties } from 'react';
import './bottom-modal.scss';
import { TouchableOpacity } from '../../common';
import { Divider } from '../divider';
import { CommonButton } from '../button';
import { DividerColorVariant } from '../../constants';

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

            {rightText && (
              <TouchableOpacity onPress={onRightAction}>
                <span className="modal-header-view-text font-semibold">
                  {rightText}
                </span>
              </TouchableOpacity>
            )}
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
