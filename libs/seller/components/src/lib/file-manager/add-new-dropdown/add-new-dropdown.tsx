import { SHARED_SVGS } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import React from 'react';
import './add-new-dropdown.scss';

interface AddNewDropdownProps {
  uploadFileClick: () => void;
  uploadFolderClick: () => void;
  createFolderClick: () => void;
}

export const AddNewDropdown: React.FC<AddNewDropdownProps> = ({
  uploadFileClick,
  uploadFolderClick,
  createFolderClick,
}) => {
  const dropdownItems = [
    {
      icon: <img src={SHARED_SVGS.UploadFileBlack} alt="" />,
      text: 'Upload File',
      onClick: uploadFileClick,
    },
    {
      icon: <img src={SHARED_SVGS.UploadFileBlack} alt="" />,
      text: 'Upload Folder',
      onClick: uploadFolderClick,
    },
    {
      icon: <SHARED_SVGS.FolderBlackComponent />,
      text: 'Create Folder',
      onClick: createFolderClick,
    },
  ];
  return (
    <div className="add-new-dropdown primary-font-regular">
      <div className="add-new-dropdown-trigger">
        <ZoButton
          label="Add New"
          startIcon={<SHARED_SVGS.AddCircleBlueIconComp />}
          size="small"
          onClick={() => {}}
          className="add-new-dropdown-trigger-btn"
        />
      </div>
      <div className="add-new-dropdown-body">
        {dropdownItems.map((item) => {
          return (
            <div className="dropdown-item" onClick={item?.onClick}>
              <div className="dropdown-item-icon">{item?.icon}</div>
              <div className="dropdown-item-text">{item?.text}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
