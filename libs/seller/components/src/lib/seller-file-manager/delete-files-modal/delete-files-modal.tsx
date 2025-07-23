import { SHARED_PNGS } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import React from 'react';
import Dialog from '@mui/material/Dialog';
import './delete-file-modal.scss';

interface DeleteFilesModalProps {
  noOfFiles: number;
  onClose: () => void;
  onDelete: () => void;
  open: boolean;
}
export const DeleteFilesModal = ({
  noOfFiles,
  onClose,
  onDelete,
  open,
}: DeleteFilesModalProps) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          borderRadius: '8px',
        },
      }}
    >
      <div className="delete-files-modal-container primary-font-regular">
        <div className="delete-files-modal-container-image">
          <img src={SHARED_PNGS.DeleteFilesImage} alt="" />
        </div>
        <div className="delete-files-modal-container-text">
          <span className="delete-files-modal-container-text-heading primary-font-semibold">
            {`Delete ${noOfFiles} ${noOfFiles > 1 ? 'items' : 'item'}`}
          </span>
          <span className="delete-files-modal-container-text-description">
            {`Deleting ${
              noOfFiles > 1 ? 'these files' : 'this file'
            } will permanently remove it from the drive. Are you sure you want to proceed?`}
          </span>
        </div>
        <div className="delete-files-modal-container-buttons">
          <ZoButton
            label="Cancel"
            onClick={onClose}
            className="delete-files-modal-container-buttons-cancel"
          />
          <ZoButton
            label="Delete"
            onClick={onDelete}
            className="delete-files-modal-container-buttons-delete"
          />
        </div>
      </div>
    </Dialog>
  );
};
