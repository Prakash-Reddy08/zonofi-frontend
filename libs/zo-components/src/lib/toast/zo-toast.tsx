import React, { useEffect, useState } from 'react';
import './zo-toast.scss';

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
   * The toast appears has slide-in animation when triggered.
   * Give the amount of time to slide-in
   */
  slideInDuration?: string;
  /**
   * Give the amount of time to slide-out
   */
  slideOutDuration?: string;
  /**
   * Give the no. of seconds to display the toast
   */
  toastTime: string;
}

export const ZoToast: React.FC<ToastMessageProps> = ({
  toastMessage,
  displayToast,
  startAdornment,
  endAdornment,
  backgroundColor,
  type,
  slideInDuration,
  slideOutDuration,
  toastTime,
}) => {
  const [showToast, setShowToast] = useState<boolean>(false);

  useEffect(() => {
    if (displayToast) {
      setShowToast(true);
    }
    const timer = setTimeout(() => {
      setShowToast(false);
    }, (parseFloat(toastTime) + 1) * 1000);

    return () => clearTimeout(timer);
  }, [displayToast]);

  return (
    showToast && (
      <div
        className="zo-toast"
        style={
          {
            backgroundColor: backgroundColor,
            '--slide-in-duration': slideInDuration,
            '--slide-out-duration': slideOutDuration,
            '--fade-out-delay': toastTime,
          } as React.CSSProperties
        }
      >
        {startAdornment && (
          <span className="zo-toast-start-adornment">{startAdornment}</span>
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
