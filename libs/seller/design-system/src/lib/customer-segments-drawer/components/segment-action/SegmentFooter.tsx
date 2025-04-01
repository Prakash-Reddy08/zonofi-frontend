import React from 'react';

import Icon from 'react-native-easy-icon';
import { IconType } from 'react-native-easy-icon/src/Icon';
import { LoadingSpinner } from '@zonofi/shared';

interface SegmentActionsFooterProps {
  selectedCountText: string;
  onClearSelection: () => void;
  onClose?: () => void;
  primaryBtnAction: () => void;
  primaryBtnText: string;
  primaryBtnIcon?: string;
  hideCloseButton?: boolean;
  primaryBtnIconType?: IconType;
  iconSize?: number;
  selectedSegments: number;
  isLoading?: boolean;
  primaryBtnStyles?: React.CSSProperties;
  bgColor?: string;
  PrimaryBtnSvgIcon?: React.FunctionComponent;
  customBtn?: any;
}

export const SegmentActionsFooter: React.FC<SegmentActionsFooterProps> = ({
  selectedCountText,
  onClearSelection,
  onClose,
  primaryBtnAction,
  primaryBtnText,
  primaryBtnIcon,
  PrimaryBtnSvgIcon,
  hideCloseButton = false,
  primaryBtnIconType = 'antdesign',
  primaryBtnStyles,
  iconSize = 20,
  selectedSegments,
  isLoading = false,
  bgColor = '#102a43',
  customBtn,
}) => {
  const [isHovered, setIsHovered] = React.useState(false);
  return (
    <div
      className="customer-selection-bar font-primary-regular"
      style={{ backgroundColor: bgColor }}
    >
      <div className="left">
        <span className="customer-info">{selectedCountText}</span>
        {selectedSegments !== 0 && (
          <button className="clear-selection" onClick={onClearSelection}>
            Clear Selection
          </button>
        )}
      </div>
      <div className="right">
        {customBtn ? (
          customBtn
        ) : (
          <button
            className={`select-segments-btn btn ${(selectedSegments === 0 || isLoading) && 'btn-disable'
              }`}
            onClick={primaryBtnAction}
            disabled={selectedSegments === 0 || isLoading}
            style={{
              ...primaryBtnStyles,
              cursor: selectedSegments === 0 || isLoading ? 'default' : 'pointer',
            }}
          >
            {primaryBtnText}
            {primaryBtnIcon ? (
              <Icon
                name={primaryBtnIcon}
                type={primaryBtnIconType}
                size={iconSize}
                color={
                  selectedSegments === 0 || isLoading ? '#fff' : '#ffffff'
                }
              />
            ) : PrimaryBtnSvgIcon ? (
              <PrimaryBtnSvgIcon />
            ) : null}
            
          </button>
        )}
        {!hideCloseButton && (
              <button className="close-btn btn" onClick={() => onClose?.()}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                {/* Close{' '} */}
                {/* <Icon name="close" type="antdesign" size={30} color="#fff" /> */}
                <Icon
                  name="close"
                  type="antdesign"
                  size={30}
                  color={isHovered ? "#32A7E8" : "#fff"}
                />
              </button>
            )}
      </div>
    </div>)
};
