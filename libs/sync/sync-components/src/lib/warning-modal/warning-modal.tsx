import React from 'react';
import './warning-modal.scss';

export const WarningModal = ({
  message,
  onConfirm,
  onCancel,
  hideWarning = false,
}) => {
  return (
    <div className="warning-modal-overlay">
      <div className="warning-modal">
        <div className="warning-header">
          {!hideWarning && (
            <>
              <span className="warning-icon">⚠️</span>
              <h2>Warning</h2>
            </>
          )}
        </div>
        <p>{message}</p>
        <div className="warning-actions">
          <button className="confirm-btn" onClick={onConfirm}>
            Yes
          </button>
          <button className="cancel-btn" onClick={onCancel}>
            No
          </button>
        </div>
      </div>
    </div>
  );
};
