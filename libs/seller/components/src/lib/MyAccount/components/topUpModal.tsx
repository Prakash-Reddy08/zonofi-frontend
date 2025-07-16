import React, { ReactNode, useEffect } from 'react';
import './topUpModal.scss';
import { ZoButton } from '@zonofi/zo-components';

interface TopUpModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
}

export const TopUpModal: React.FC<TopUpModalProps> = ({
  isOpen,
  onClose,
  children,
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

  return (
    <div className="topup-modal-backdrop" onClick={handleBackdropClick}>
      <div className="topup-modal-container">{children}</div>
    </div>
  );
};
