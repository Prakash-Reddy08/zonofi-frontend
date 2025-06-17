import React, { useEffect, useRef, useState } from 'react';
import { SVGS } from '../../../assets';
import './file-card.scss';

interface FileCardProps {
  deleteFile: () => void;
  file: File;
  fileName: string;
  fileSize: string;
  viewFile: (file: File) => void;
}

export const FileCard: React.FC<FileCardProps> = ({
  deleteFile,
  file,
  fileName,
  fileSize,
  viewFile,
}) => {
  const menuRef = useRef<HTMLDivElement>(null);
  const [openMenu, setOpenMenu] = useState<boolean>(false);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpenMenu(false);
      }
    };

    if (openMenu) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [openMenu]);

  return (
    <div className="file-card">
      <img src={SVGS.Document} alt="" className="file-card-icon" />
      <div className="file-card-data">
        <span className="file-card-data-heading primary-font-bold">
          {fileName}
        </span>
        <span className="file-card-data-subheading primary-font-regular">
          {fileSize}
        </span>
      </div>
      <div className="file-card-more">
        <img
          src={SVGS.MoreIcon}
          alt=""
          className={`file-card-more-icon ${openMenu ? 'open-menu' : ''}`}
          onClick={() => setOpenMenu(!openMenu)}
        />
        {openMenu && (
          <div
            className="file-card-more-menu"
            ref={menuRef}
            onMouseDown={(e) => e.stopPropagation()}
          >
            <div
              className="file-card-more-menu-item view-option primary-font-regular"
              onClick={() => {
                viewFile(file);
                setOpenMenu(false);
              }}
            >
              <img
                src={SVGS.EyeIcon}
                alt=""
                className="file-card-more-menu-item-icon"
              />
              <span className="file-card-more-menu-item-text">View</span>
            </div>
            <div
              className="file-card-more-menu-item delete-option primary-font-regular"
              onClick={() => {
                deleteFile();
                // setOpenMenu(false);
                console.log('test: delete clicked');
              }}
            >
              <img
                src={SVGS.DeleteIcon}
                alt=""
                className="file-card-more-menu-item-icon"
              />
              <span className="file-card-more-menu-item-text">Delete</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
