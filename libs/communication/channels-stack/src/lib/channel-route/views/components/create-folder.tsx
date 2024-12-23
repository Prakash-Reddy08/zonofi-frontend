import { SHARED_SVGS } from '@zonofi/shared';
import { ZoInputText } from '@zonofi/zo-components';
import React from 'react';
import './create-folder.scss';
import { CircularProgress } from '@mui/material';
interface CreateFolderProps {
  onAddFolder: (folderName: string) => void;
  onCancel: () => void;
  isLoading: boolean;
}
export const CreateFolder: React.FC<CreateFolderProps> = ({
  onCancel,
  onAddFolder,
  isLoading,
}) => {
  const [folderName, setFolderName] = React.useState('');
  return (
    <div className="create-folder">
      <ZoInputText
        name="folderName"
        value={folderName}
        inputFieldProps={{
          placeholder: 'Enter Folder Name',
          onChange: (e) => setFolderName(e.target.value),
          className: 'create-folder-input',
          width: '183px',
          height: '36px',
        }}
        onBlur={() => {}}
      />
      <div className="create-folder-actions">
        {isLoading ? (
          <CircularProgress color="primary" size={'20px'} />
        ) : (
          <>
            <div
              className="create-folder-actions-action"
              onClick={(e) => {
                e.stopPropagation();
                onCancel();
              }}
            >
              <img src={SHARED_SVGS.CloseCrossIcon} alt="" />
            </div>
            <div
              className="create-folder-actions-action"
              onClick={(e) => {
                e.stopPropagation();
                if (!folderName) return;
                onAddFolder(folderName);
              }}
            >
              <img src={SHARED_SVGS.CheckIconBlack} alt="" />
            </div>
          </>
        )}
      </div>
    </div>
  );
};
