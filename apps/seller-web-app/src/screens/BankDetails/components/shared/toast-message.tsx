import { SHARED_SVGS } from '@zonofi/shared';
import React from 'react';
import './toast-message.scss';

interface ToastMessageProps {
  toastMessage: string;
  type?: string;
}

export const ToastMessage: React.FC<ToastMessageProps> = ({
  toastMessage,
  type,
}) => {
  return (
    <div className="toast-message">
      <SHARED_SVGS.VerificationSuccess />
      <span className="primary-font-regular toast-message-text">
        {toastMessage}
      </span>
    </div>
  );
};
