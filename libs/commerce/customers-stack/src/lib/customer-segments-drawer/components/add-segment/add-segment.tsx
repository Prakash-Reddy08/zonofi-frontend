import React, { useState } from 'react';
import Icon from 'react-native-easy-icon';
import './add-segment.scss';
import { CircularProgress } from '@mui/material';
interface AddSegmentProps {
  onSave: (value: string) => void;
  onCancel: () => void;
  placeHolder: string;
  isAdding: boolean;
  value: string;
  setValue: React.Dispatch<React.SetStateAction<string>>;
}
export const AddSegment: React.FC<AddSegmentProps> = ({
  placeHolder,
  onCancel,
  onSave,
  isAdding,
  value,
  setValue,
}) => {
  return (
    <div className="add-input-container primary-font-regular">
      <Icon name="chatbubbles-outline" type="ionicon" size={15} />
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
          <div
            onClick={() => {
              if (isAdding) return;
              onSave(value);
            }}
            className={`save ${value.length === 0 ? 'disabled' : ''}`}
          >
            Save
          </div>
          <div className="cancel" onClick={onCancel}>
            Cancel
          </div>
        </>
      )}
    </div>
  );
};
