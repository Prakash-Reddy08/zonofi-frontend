import { CustomSvg, SHARED_SVGS } from '@zonofi/shared';
import { ZoInputText } from '@zonofi/zo-components';
import React, { useEffect } from 'react';
import './create-folder.scss';
import { CircularProgress, Tooltip } from '@mui/material';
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
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      e.stopPropagation();
      if (e.key === 'Escape') {
        onCancel();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);
  const [isHoveredOnCreate, setIsHoveredOnCreate] = React.useState(false);
  return (
    <div className="create-folder">
      <ZoInputText
        name="folderName"
        value={folderName}
        inputFieldProps={{
          placeholder: 'Enter Folder Name',
          onChange: (e) => setFolderName(e.target.value),
          className: 'create-folder-input Segoe-UI-VF',
          width: '183px',
          height: '36px',
        }}
        focusInput={true}
        onBlur={() => {}}
      />
      <div className="create-folder-actions">
        {isLoading ? (
          <CircularProgress color="primary" size={'20px'} />
        ) : (
          <>
            <Tooltip title="Cancel">
              <button
                className="create-folder-actions-action cancel"
                onClick={(e) => {
                  e.stopPropagation();
                  onCancel();
                }}
              >
                <img src={SHARED_SVGS.CloseRed} alt="" />
              </button>
            </Tooltip>
            <Tooltip title="Create Folder">
              <button
                className="create-folder-actions-action create"
                onClick={(e) => {
                  e.stopPropagation();
                  if (!folderName) return;
                  onAddFolder(folderName);
                }}
                onFocus={() => setIsHoveredOnCreate(true)}
                onBlur={() => setIsHoveredOnCreate(false)}
                onMouseEnter={() => setIsHoveredOnCreate(true)}
                onMouseLeave={() => setIsHoveredOnCreate(false)}
              >
                {isHoveredOnCreate ? (
                  <img src={SHARED_SVGS.CheckIconBlue} />
                ) : (
                  <img src={SHARED_SVGS.CheckIconBlack} />
                )}
              </button>
            </Tooltip>
          </>
        )}
      </div>
    </div>
  );
};
