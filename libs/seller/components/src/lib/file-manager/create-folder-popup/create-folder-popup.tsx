import { ZoButton, ZoInputText } from '@zonofi/zo-components';
import React from 'react';
import './create-folder-popup.scss';

interface CreateFolderPopupProps {
  folderName: string;
  onCreateFolder: () => void;
  onPopupClose: () => void;
  setFolderName: (val: string) => void;
  isCreatingFolder: boolean;
}

export const CreateFolderPopup: React.FC<CreateFolderPopupProps> = ({
  folderName,
  onCreateFolder,
  onPopupClose,
  setFolderName,
  isCreatingFolder,
}) => {
  return (
    <div className="create-folder-popup primary-font-regular">
      <div className="create-folder-popup-content">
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
    </div>
  );
};
