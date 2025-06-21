import { CustomSvg, SHARED_SVGS } from '@zonofi/shared';
import React, { useEffect, useRef, useState } from 'react';
import './actions-menu.scss';

interface ActionsMenuProps {
  handleDelete: () => void;
  handleDownload: () => void;
}

export const ActionsMenu: React.FC<ActionsMenuProps> = ({
  handleDelete,
  handleDownload,
}) => {
  const [popupOpen, setPopUpOpen] = useState<boolean>(false);
  const popupRef = useRef<HTMLDivElement | null>(null);
  const dropdownItems = [
    {
      color: '#000000',
      icon: <SHARED_SVGS.DownloadComponent width={20} height={20} />,
      onClick: handleDownload,
      text: 'Download File',
    },
    {
      color: '#DD360C',
      icon: (
        <CustomSvg
          svg={SHARED_SVGS.DeleteIcon}
          width={20}
          height={20}
          colors={{
            fill: '#DD360C',
          }}
        />
      ),
      onClick: handleDelete,
      text: 'Delete File',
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
    <div className="actions-menu primary-font-regular" ref={popupRef}>
      <div
        className="actions-menu-trigger"
        onClick={(e) => {
          e.stopPropagation();
          setPopUpOpen(!popupOpen);
        }}
        onDoubleClick={(e) => {
          e.stopPropagation();
        }}
      >
        <SHARED_SVGS.KebabMenuComp
          className={`actions-menu-trigger-btn ${
            popupOpen ? 'actions-menu-trigger-btn-open' : ''
          }`}
        />
      </div>
      {popupOpen && (
        <div className="actions-menu-body">
          {dropdownItems.map((item) => {
            return (
              <div
                className="dropdown-item"
                onClick={(e) => {
                  e.stopPropagation();
                  item?.onClick();
                  setPopUpOpen(false);
                }}
                style={{ color: item?.color }}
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
