import React from 'react';
import './segment-actions-footer.scss';
import Icon from 'react-native-easy-icon';
import { IconType } from 'react-native-easy-icon/src/Icon';
import { LoadingSpinner } from '@zonofi/shared';
import { Tooltip } from '@mui/material';
import { SVGS } from '@zonofi/commerce-design-system';

interface SegmentActionsFooterProps {
  selectedCountText: string;
  onClearSelection: () => void;
  onClose?: () => void;
  primaryBtnAction: () => void;
  primaryBtnText: string;
  primaryBtnIcon: string;
  hideCloseButton?: boolean;
  primaryBtnIconType?: IconType;
  iconSize?: number;
  selectedSegments: number;
  isLoading?: boolean;
  primaryBtnStyles?: React.CSSProperties;
  bgColor?: string;
}

export const SegmentActionsFooter: React.FC<SegmentActionsFooterProps> = ({
  selectedCountText,
  onClearSelection,
  onClose,
  primaryBtnAction,
  primaryBtnText,
  primaryBtnIcon,
  hideCloseButton = false,
  primaryBtnIconType = 'antdesign',
  primaryBtnStyles,
  iconSize = 20,
  selectedSegments,
  isLoading = false,
  bgColor = '#102a43',
}) => {
  const [isHovered, setIsHovered] = React.useState(false);

  // ESC key handler
  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose?.(); // Call onClose when ESC is pressed
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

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
        <button
          className={`select-segments-btn btn ${
            (selectedSegments === 0 || isLoading) && 'btn-disable'
          }`}
          onClick={primaryBtnAction}
          disabled={selectedSegments === 0 || isLoading}
          style={primaryBtnStyles}
        >
          {primaryBtnText}
          <Icon
            name={primaryBtnIcon}
            type={primaryBtnIconType}
            size={iconSize}
            color={selectedSegments === 0 || isLoading ? '#fff' : '#ffffff'}
          />
        </button>
        {!hideCloseButton && (
          <Tooltip
            arrow
            placement="top-end"
            title={
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '4px',
                  paddingLeft: '8px',
                  paddingRight: '8px',
                }}
              >
                <img src={SVGS.EscIcon} />
                <span
                  className="secondary-font-regular"
                  style={{ fontSize: '12px' }}
                >
                  <span style={{ fontWeight: '600' }}>Esc</span> to Close
                </span>
              </div>
            }
          >
            <button
              className="close-btn btn"
              onClick={() => onClose?.()}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              {/* Close{' '} */}
              {/* <Icon name="close" type="antdesign" size={30} color="#fff" /> */}
              <Icon
                name="close"
                type="antdesign"
                size={30}
                color={isHovered ? '#32A7E8' : '#fff'}
              />
            </button>
          </Tooltip>
        )}
      </div>
    </div>
  );
};
