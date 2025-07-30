import React, { ReactNode, useEffect } from 'react';
import './modal.scss';
import { ZoButton } from '@zonofi/zo-components';
import { SHARED_SVGS, Tooltip } from '@zonofi/shared';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  header: string;
  children: ReactNode;
  primaryBtnText?: string;
  secondaryBtnText?: string;
  onPrimaryClick?: () => void;
  onSecondaryClick?: () => void;
  isLoading?: boolean;
  secondBtnDisable?: boolean;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  header,
  children,
  primaryBtnText = 'Save',
  secondaryBtnText = 'Cancel',
  onPrimaryClick,
  onSecondaryClick,
  isLoading,
  secondBtnDisable,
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
    <div className="modal-backkkkdrop" onClick={handleBackdropClick}>
      <div className="modal-container">
        <div className="modal-header">
          <div className="modal-title primary-font-bold">{header}</div>
          {/* <img
            src={SHARED_SVGS.CloseCrossIcon}
            onClick={onClose}
            aria-label="Close"
          /> */}
          <Tooltip title="Close" arrow>
            <button className="closeButton" onClick={onClose}>
              <img src={SHARED_SVGS.CloseCrossIcon} />
            </button>
          </Tooltip>
        </div>
        <div className="modal-content">{children}</div>
        <div className="modal-footer">
          {secondaryBtnText && (
            <ZoButton
              className="modal-btn secondary-btn"
              onClick={handleSecondaryClick}
              label={secondaryBtnText}
              variant="secondary"
              disabled={isLoading}
            />
          )}
          {primaryBtnText && (
            <ZoButton
              onClick={handlePrimaryClick}
              variant="primary"
              label={primaryBtnText}
              isLoading={isLoading}
              disabled={isLoading || secondBtnDisable}
            />
          )}
        </div>
      </div>
    </div>
  );
};
