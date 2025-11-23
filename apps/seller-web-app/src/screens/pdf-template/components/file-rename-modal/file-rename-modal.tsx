import { SHARED_PNGS } from '@zonofi/shared';
import { ZoButton, ZoInputText } from '@zonofi/zo-components';
import Dialog from '@mui/material/Dialog';
import './file-rename-modal.scss';
import { useState } from 'react';

interface FileRenameModalProps {
  fileName: string;
  onClose: () => void;
  onRename: () => void;
  open: boolean;
  renameInput: string;
  setRenameInput: (renameInput: string) => void;
}
export const FileRenameModal = ({
  fileName,
  onClose,
  onRename,
  open,
  renameInput,
  setRenameInput,
}: FileRenameModalProps) => {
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
      <div className="file-rename-container">
        <div className="file-rename-container-header">
          <span className="file-rename-container-header-text primary-font-regular">
            Rename
          </span>
        </div>
        <div className="file-rename-container-body">
          <ZoInputText
            name={'fileName'}
            title={'Please enter the name for the file'}
            onBlur={() => {}}
            value={renameInput}
            inputFieldProps={{
              name: 'Name',
              value: renameInput,
              onChange: (e) => setRenameInput(e?.target.value),
              style: {
                width: '100%',
              },
            }}
            placeholder="Enter file"
            required={true}
          />
        </div>
        <div className="file-rename-container-button">
          <ZoButton
            onClick={() => {
              onClose();
            }}
            label={'Cancel'}
            className="file-rename-container-button-cancel"
          />
          <ZoButton
            onClick={() => {
              onRename();
            }}
            label={'Okay'}
            className="file-rename-container-button-okay"
          />
        </div>
      </div>
    </Dialog>
  );
};
