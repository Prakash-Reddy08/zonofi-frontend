import { ZoButton, ZoInputText } from '@zonofi/zo-components';
import React from 'react';
import './create-folder-modal.scss';
import Dialog from '@mui/material/Dialog';

interface CreateFolderModalProps {
  folderName: string;
  isCreatingFolder: boolean;
  onCreateFolder: () => void;
  open: boolean;
  onPopupClose: () => void;
  setFolderName: (val: string) => void;
}

export const CreateFolderModal: React.FC<CreateFolderModalProps> = ({
  folderName,
  isCreatingFolder,
  onCreateFolder,
  open,
  onPopupClose,
  setFolderName,
}) => {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !isCreatingFolder) {
      onCreateFolder();
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onPopupClose}
      PaperProps={{
        sx: {
          borderRadius: '8px',
        },
      }}
    >
      <div className="create-folder-modal-content">
        <div className="popup-header">
          <span className="popup-header-text primary-font-semibold">
            Create folder
          </span>
        </div>
        <div className="popup-body">
          <ZoInputText
            name=""
            onBlur={() => {}}
            value={folderName}
            placeholder="Folder Name"
            inputFieldProps={{
              onChange: (e) => {
                const value = e.target.value;
                setFolderName(value);
              },
              onKeyDown: handleKeyDown,
            }}
          />
          <div className="popup-body-buttons">
            <ZoButton
              onClick={onPopupClose}
              label={'Cancel'}
              size="small"
              className="popup-body-buttons-cancel"
            />
            <ZoButton
              onClick={onCreateFolder}
              label={'Create'}
              size="small"
              className="popup-body-buttons-create"
              isLoading={isCreatingFolder}
            />
          </div>
        </div>
      </div>
    </Dialog>
  );
};
