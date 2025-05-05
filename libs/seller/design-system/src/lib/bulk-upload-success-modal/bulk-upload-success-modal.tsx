import React from 'react';
import './bulk-upload-success-modal.scss';
import { ZoButton } from '@zonofi/zo-components';
import { SHARED_SVGS } from '@zonofi/shared';

interface BulkCreateSuccessModalProps {
  entityType: string;
  path: string;
  actionMenuText?: string;
  uploadHistoryText?: string;
  onClose: () => void;
  onViewStatus: () => void;
}

export const BulkUploadSuccessModal: React.FC<BulkCreateSuccessModalProps> = ({
  entityType,
  path,
  actionMenuText = 'action menu',
  uploadHistoryText = 'Bulk Upload History',
  onClose,
  onViewStatus,
}) => {
  const capitalizedEntityType =
    entityType.charAt(0).toUpperCase() + entityType.slice(1);

  return (
    <div className="bulk-create-success-modal">
      <div className="bulk-create-success-modal__content">
        <div className="bulk-create-success-modal__icon">
          <img src={SHARED_SVGS.BulkUploadSuccess} alt="" />
        </div>

        <div className="bulk-create-success-modal__info-container">
          <h2 className="bulk-create-success-modal__title primary-font-semibold">
            Bulk {capitalizedEntityType} Creation Initiated
          </h2>
          <div className="bulk-create-success-modal__info-bottom">
            <p className="bulk-create-success-modal__message primary-font-regular">
              Your bulk {entityType} is being processed. You'll be notified once
              it's completed.
            </p>
            <br />
            <p className="bulk-create-success-modal__instruction primary-font-regular">
              We will notify you once the process is complete.
              <br />
              Go to the{' '}
              <span className="bulk-create-success-modal__path primary-font-semibold">
                {path} &gt; Click on "{actionMenuText}"
              </span>{' '}
              near
              <br />
              Add {entityType.slice(0, -1)} and click on{' '}
              <span className="bulk-create-success-modal__action-text primary-font-semibold">
                "{uploadHistoryText}"
              </span>{' '}
              to view the status.
            </p>
          </div>
        </div>

        <div className="bulk-create-success-modal__actions">
          <ZoButton
            variant="secondary"
            className="bulk-create-success-modal__actions-button"
            label={'Close'}
            onClick={onClose}
          />
          <ZoButton
            variant="primary"
            className="bulk-create-success-modal__actions-button"
            label={'View Upload Status'}
            onClick={onViewStatus}
          />
        </div>
      </div>
    </div>
  );
};
