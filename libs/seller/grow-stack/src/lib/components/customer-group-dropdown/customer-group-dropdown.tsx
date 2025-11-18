import React, { useState } from 'react';
import './customer-group-dropdown.scss';
import Popup from 'reactjs-popup';
import { CustomerGroupListItem, FolderItem } from '@zonofi/seller-rtk-store';
import { SHARED_SVGS } from '@zonofi/shared';

export interface DropdownProps {
  rootGroups: CustomerGroupListItem[];
  subFolders: FolderItem[];
  selected: CustomerGroupListItem[];
  onChange: (selected: CustomerGroupListItem[]) => void;
}

export const CustomerGroupDropdown: React.FC<DropdownProps> = ({
  rootGroups,
  subFolders,
  selected,
  onChange,
}) => {
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(
    new Set([])
  );
  const [isOpen, setIsOpen] = useState(false);
  const toggleGroup = (data: CustomerGroupListItem) => {
    const newSelected = selected.find((group) => group.id === data.id)
      ? selected.filter((group) => group.id !== data.id)
      : [...selected, data];
    onChange(newSelected);
  };

  const toggleFolder = (folderId: string) => {
    const newExpanded = new Set(expandedFolders);
    newExpanded.has(folderId)
      ? newExpanded.delete(folderId)
      : newExpanded.add(folderId);
    setExpandedFolders(newExpanded);
  };

  const getAllGroups = () => {
    const allGroups = [...rootGroups];

    const collect = (folders: FolderItem[]) => {
      folders.forEach((folder) => {
        allGroups.push(...folder.customerGroups);
        if (folder.subFolders?.length) collect(folder.subFolders);
      });
    };

    collect(subFolders);
    return allGroups;
  };

  const getSelectedGroups = () => {
    return (
      <div className="grow-dashboard-selected-groups-container">
        {selected.length === 0 ? (
          <div className="grow-dashboard-selected-group-empty primary-font-regular seller-font-size-regular">
            Select groups
          </div>
        ) : (
          selected.map((group) => {
            return (
              <div
                className="grow-dashboard-selected-group-item primary-font-regular seller-font-size-small"
                key={group.id}
              >
                <div className="grow-dashboard-selected-group-name">
                  {group.emojiId} {group.name}
                </div>
                <img
                  src={SHARED_SVGS.CloseIconSmall}
                  alt=""
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleGroup(group);
                  }}
                />
              </div>
            );
          })
        )}
      </div>
    );
  };

  const renderCustomerGroup = (group: CustomerGroupListItem, level = 0) => (
    <div
      key={group.id}
      className="grow-dashboard-group-item"
      style={{ marginLeft: `${level * 16}px` }}
      onClick={() => toggleGroup(group)}
    >
      <img
        src={
          selected.includes(group)
            ? SHARED_SVGS.CheckBoxZonoBlue
            : SHARED_SVGS.CheckBoxDefault
        }
        alt=""
        className="grow-dashboard-checkbox"
      />
      <span className="grow-dashboard-emoji">{group.emojiId}</span>
      <span className="grow-dashboard-group-name primary-font-regular seller-font-size-regular">
        {group.name}
      </span>
      {group.isAutomatic && <img src={SHARED_SVGS.AutomaticGroupIcon} alt="" />}
    </div>
  );

  const renderSubFolder = (folder: FolderItem, level = 0) => (
    <div
      key={folder.id}
      className="grow-dashboard-folder"
      style={{ marginLeft: `${level * 16}px` }}
    >
      <div
        className="grow-dashboard-folder-header"
        onClick={() => toggleFolder(folder.id)}
      >
        <img
          src={SHARED_SVGS.CaretDownIcon}
          alt=""
          style={{
            transform: !expandedFolders.has(folder.id)
              ? 'rotate(-90deg)'
              : 'rotate(0deg)',
          }}
        />
        <span className="grow-dashboard-folder-name seller-font-size-regular primary-font-regular">
          {folder.name}
        </span>
      </div>
      {expandedFolders.has(folder.id) && (
        <div className="grow-dashboard-folder-body">
          {folder.customerGroups.map((x) => renderCustomerGroup(x, level + 1))}
          {folder.subFolders?.map((x) => renderSubFolder(x, level + 1))}
        </div>
      )}
    </div>
  );

  return (
    <div className="grow-dashboard-dropdown">
      <Popup
        trigger={
          <button className="grow-dashboard-trigger" type="button">
            {getSelectedGroups()}
            <img
              src={SHARED_SVGS.ArrowDownDark}
              alt=""
              style={{
                transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
              }}
            />
          </button>
        }
        position={['bottom left', 'top left']}
        closeOnDocumentClick
        contentStyle={{
          width: '32%',
          maxHeight: '280px',
          borderRadius: '8px',
          zIndex: 1000000,
          overflow: 'auto',
          background: '#fff',
          border: '1px solid #d0d5dd',
          padding: '8px 0',
          boxSizing: 'border-box',
        }}
        arrow={false}
        onOpen={() => {
          setIsOpen(true);
        }}
        onClose={() => {
          setIsOpen(false);
        }}
      >
        {rootGroups.map((x) => renderCustomerGroup(x))}
        {subFolders.map((folder) => renderSubFolder(folder))}
      </Popup>
    </div>
  );
};
