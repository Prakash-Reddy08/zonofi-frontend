import { ZoInputText, ZoInputTextArea } from '@zonofi/zo-components';
import React from 'react';
import {
  CreatableFolderSelect,
  IFolderOption,
} from './creatable-folder-select';
import './form.scss';

export type IChannelDetails = {
  name: string;
  folder: {
    addTo: 'new' | 'existing';
    name: string;
    color?: string;
  };
  description: string;
};

interface FormProps {
  name: string;
  description: string;
  selectedFolder: IFolderOption;
  folderOptions: IFolderOption[];
  handleChangeFolder: (folder: IFolderOption) => void;
  handleFormDataChange: ({
    name,
    value,
  }: {
    name: keyof IChannelDetails;
    value: string;
  }) => void;
  onCreateFolder: (value: string) => void;
}
export const Form: React.FC<FormProps> = ({
  name,
  description,
  selectedFolder,
  folderOptions,
  handleChangeFolder,
  onCreateFolder,
  handleFormDataChange,
}) => {
  return (
    <div className="form-main">
      <div className="form-inputs">
        <ZoInputText
          name="name"
          title="Channel Name"
          value={name}
          inputFieldProps={{
            onChange: (e) => {
              handleFormDataChange({
                name: 'name',
                value: e.target.value,
              });
            },
          }}
          onBlur={() => {}}
        />
        <CreatableFolderSelect
          options={folderOptions}
          selectedOption={selectedFolder}
          onOptionSelected={handleChangeFolder}
          onCreateOption={onCreateFolder}
          placeholder="Select a folder"
          className="custom-folder-dropdown"
          label="Assign To Folder"
        />
      </div>
      <div className="form-textarea">
        <ZoInputTextArea
          title="Description"
          value={description}
          onChange={(e) => {
            handleFormDataChange({
              name: 'description',
              value: e.target.value,
            });
          }}
        />
      </div>
    </div>
  );
};
