import { SHARED_SVGS } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import React, { useEffect, useRef, useState } from 'react';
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
  const [popupOpen, setPopUpOpen] = useState<boolean>(false);
  const popupRef = useRef<HTMLDivElement | null>(null);
  const dropdownItems = [
    {
      icon: <SHARED_SVGS.UploadFileBlackComponent width={20} height={20} />,
      text: 'Upload File',
      onClick: uploadFileClick,
    },
    {
      icon: <SHARED_SVGS.UploadFileBlackComponent width={20} height={20} />,
      text: 'Upload Folder',
      onClick: uploadFolderClick,
    },
    {
      icon: <SHARED_SVGS.FolderBlackComponent />,
      text: 'Create Folder',
      onClick: createFolderClick,
    },
  ];

  const handleClickOutside = (event: MouseEvent) => {
    if (popupRef.current && !popupRef.current.contains(event.target as Node)) {
      setPopUpOpen(false);
    }
  };

  useEffect(() => {
    if (popupOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [popupOpen]);

  return (
    <div className="add-new-dropdown primary-font-regular" ref={popupRef}>
      <div className="add-new-dropdown-trigger">
        <ZoButton
          label="Add New"
          // startIcon={<SHARED_SVGS.AddCircleBlueIconComp />}
          size="small"
          onClick={() => {
            setPopUpOpen(!popupOpen);
          }}
          className={`add-new-dropdown-trigger-btn ${
            popupOpen ? 'add-new-dropdown-trigger-btn-open' : ''
          }`}
        />
      </div>
      {popupOpen && (
        <div className="add-new-dropdown-body">
          {dropdownItems.map((item) => {
            return (
              <div
                className="dropdown-item"
                onClick={() => {
                  item?.onClick();
                  setPopUpOpen(false);
                }}
              >
                <div className="dropdown-item-icon">{item?.icon}</div>
                <div className="dropdown-item-text">{item?.text}</div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
