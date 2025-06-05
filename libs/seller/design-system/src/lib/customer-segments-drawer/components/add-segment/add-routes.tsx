import React, { useState } from 'react';
import Icon from 'react-native-easy-icon';
import './add-segment.scss';
import { CircularProgress } from '@mui/material';
import { SVGS } from '@zonofi/commerce-design-system';

interface FolderOption {
  id: string;
  name: string;
}

interface AddRoutesProps {
  onSave: (value: string, folderId?: string) => void;
  onCancel: () => void;
  placeHolder: string;
  isAdding: boolean;
  value: string;
  setValue: React.Dispatch<React.SetStateAction<string>>;
  type: 'folder' | 'route';
  folderList?: FolderOption[];
  isEditMode?: boolean;
}
export const AddRoutes: React.FC<AddRoutesProps> = ({
  placeHolder,
  onCancel,
  onSave,
  isAdding,
  value,
  setValue,
  type,
  folderList = [],
  isEditMode,
}) => {
  const [selectedFolder, setSelectedFolder] = useState<string | undefined>();
  if (type === 'route') {
    return (
      <div className="add-route-custom-ui primary-font-regular">
        {/* Header */}
        <div className="head" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Icon
            name="arrowleft"
            type="antdesign"
            size={20}
            color="#000"
            onPress={onCancel}
          />
          <h4 style={{ margin: 0 }}>{isEditMode ? 'Edit Route' : 'Create Route'}</h4>
        </div>

        {/* Title */}
        <div className='routeSec'>
          <p style={{ margin: '0', padding: '0', marginBottom: '4px', fontWeight: 500, fontSize: '14px' }}>Route Name</p>

          {/* Input Field */}
          <input
            type="text"
            className="add-input"
            placeholder={placeHolder}
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
        </div>
        <div className='assigntoFolderSec'>
          <p style={{ margin: '0', padding: '0', marginBottom: '4px', fontWeight: 500, fontSize: '14px' }}>Assign to Folder</p>
          <select
            className="folder-select"
            value={selectedFolder || ''}
            onChange={(e) => setSelectedFolder(e.target.value || undefined)}
            style={{ padding: '8px', borderRadius: 4, border: '1px solid #ccc', width: '100%' }}
          >
            <option value="">Select</option>
            {folderList.map((folder) => (
              <option key={folder.id} value={folder.id}>
                {folder.name}
              </option>
            ))}
          </select>
        </div>

        {/* Buttons */}
        <div style={{ margin: 0, padding: 0, display: 'flex', gap: '8px' }}>
          <button
            className="save-primary-btn"
            disabled={value.length === 0 || isAdding}
            onClick={() => !isAdding && onSave(value, selectedFolder)}
          >
            {isAdding ? 'Saving...' : 'Save and Assign Members'}
          </button>
          <button className="cancel-secondary-btn" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="add-input-container routesSec primary-font-regular">
      {/* <Icon name="chatbubbles-outline" type="ionicon" size={15} /> */}
      <input
        type="text"
        className="add-input"
        placeholder={placeHolder}
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      {isAdding ? (
        <CircularProgress size={'15px'} color={'primary'} />
      ) : (
        <>
          <div className="cancel" onClick={onCancel}>
            <SVGS.CloseRedIcon />
          </div>
          <div
            onClick={() => {
              if (isAdding) return;
              onSave(value);
            }}
            className={`save ${value.length === 0 ? 'disabled' : ''}`}
          >
            <SVGS.TickIcon />
          </div>
        </>
      )}
    </div>
  );
};