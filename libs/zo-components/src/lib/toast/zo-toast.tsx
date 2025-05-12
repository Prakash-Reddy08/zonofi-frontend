import React, { useEffect, useState } from 'react';
import './zo-toast.scss';
import { SHARED_SVGS } from '@zonofi/shared';

interface ToastMessageProps {
  /**
   * Provide the message for the toast. This message should be displayed in the toast
   */
  toastMessage: string;
  /**
   * Boolean value to trigger the toast
   */
  displayToast: boolean;
  /**
   * An element to display at the start of the toast
   * Example: An icon
   */
  startAdornment?: React.JSX.Element;
  /**
   * An element to display at the end of the toast
   * Example: An icon
   */
  endAdornment?: React.JSX.Element;
  /**
   * Provide a background-color if another background color is required
   */
  backgroundColor?: string;
  /**
   * Provide the type of the toast
   */
  type?: 'success' | 'failure';
  /**
   * Give the no. of seconds to display the toast
   */
  toastTime?: number;
}

export const ZoToast: React.FC<ToastMessageProps> = ({
  toastMessage,
  displayToast,
  startAdornment,
  endAdornment,
  backgroundColor,
  type,
  toastTime = 2,
}) => {
  const [showToast, setShowToast] = useState<boolean>(false);

  useEffect(() => {
    if (displayToast) {
      setShowToast(true);
    }
    const timer = setTimeout(() => {
      setShowToast(false);
    }, (toastTime + 0.2) * 1000);

    return () => clearTimeout(timer);
  }, [displayToast]);

  return (
    showToast && (
      <div
        className="zo-toast"
        style={
          {
            backgroundColor: backgroundColor,
            '--fade-out-delay': toastTime + 's',
          } as React.CSSProperties
        }
      >
        {startAdornment ? (
          <span className="zo-toast-start-adornment">{startAdornment}</span>
        ) : (
          <SHARED_SVGS.VerificationSuccess className="zo-toast-start-adornment" />
        )}
        <span className="primary-font-regular zo-toast-message">
          {toastMessage}
        </span>
        {endAdornment && (
          <span className="zo-toast-end-adornment">{endAdornment}</span>
        )}
      </div>
    )
  );
};
