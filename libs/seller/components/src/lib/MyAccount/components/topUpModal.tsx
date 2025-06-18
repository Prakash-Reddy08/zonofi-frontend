import React, { ReactNode, useEffect } from 'react';
import './topUpModal.scss';
import { ZoButton } from '@zonofi/zo-components';
import { SHARED_SVGS } from '@zonofi/shared';

interface TopUpModalProps {
  isOpen: boolean;
  onClose: () => void;
  header: string;
  children: ReactNode;
  primaryBtnText?: string;
  secondaryBtnText?: string;
  onPrimaryClick?: () => void;
  onSecondaryClick?: () => void;
  disabled?: boolean;
}

export const TopUpModal: React.FC<TopUpModalProps> = ({
  isOpen,
  onClose,
  header,
  children,
  primaryBtnText = 'Save',
  secondaryBtnText = 'Cancel',
  onPrimaryClick,
  onSecondaryClick,
  disabled = false,
}) => {
  useEffect(() => {
    // Add event listener to handle escape key press
    const handleEscapeKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscapeKey);

    return () => {
      document.removeEventListener('keydown', handleEscapeKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handlePrimaryClick = () => {
    if (onPrimaryClick) {
      onPrimaryClick();
    } else {
      onClose();
    }
  };

  const handleSecondaryClick = () => {
    if (onSecondaryClick) {
      onSecondaryClick();
    } else {
      onClose();
    }
  };

  return (
    <div className="topup-modal-backdrop" onClick={handleBackdropClick}>
      <div className="topup-modal-container">
        <div className="topup-modal-header">
          {/* <div className="topup-modal-title primary-font-semibold">{header}</div> */}
          <img
            src={SHARED_SVGS.CloseCrossIcon}
            onClick={onClose}
            aria-label="Close"
          />
        </div>
        <div className="topup-modal-content">{children}</div>
        <div className="topup-modal-footer">
          {/* {secondaryBtnText && (
            <ZoButton
              className="topup-modal-btn secondary-btn"
              onClick={handleSecondaryClick}
              label={secondaryBtnText}
              variant="secondary"
            />
          )} */}
          {primaryBtnText && (
            <ZoButton
              onClick={handlePrimaryClick}
              variant="primary"
              disabled={disabled}
              label={primaryBtnText}
              style={{ fontWeight: '600' }}
            />
          )}
        </div>
      </div>
    </div>
  );
};
