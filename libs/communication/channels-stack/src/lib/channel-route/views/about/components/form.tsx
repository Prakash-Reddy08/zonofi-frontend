import { ZoInputText, ZoInputTextArea } from '@zonofi/zo-components';
import React from 'react';
import {
  CreatableFolderSelect,
  IFolderOption,
} from './creatable-folder-select';
import './form.scss';
import { Folder } from '@zonofi/seller-rtk-store';

export type IChannelDetails = {
  name: string;
  folder: {
    addTo: 'new' | 'existing';
    name: string;
    color?: string;
  } | null;
  description: string;
};

interface FormProps {
  name: string;
  description: string;
  selectedFolder: IFolderOption;
  folderOptions: IFolderOption[];
  handleChangeFolder: (folder: IFolderOption) => void;
  handleClearFolderSelection: () => void;

  handleFormDataChange: ({
    name,
    value,
  }: {
    name: keyof IChannelDetails;
    value: string;
  }) => void;
  onCreateFolder: (value: string, folderId: string) => Promise<void>;
  isCreatingFolder: boolean;
  disableFolderOption: boolean;
  sections: Folder[];
}
export const Form: React.FC<FormProps> = ({
  name,
  description,
  selectedFolder,
  folderOptions,
  handleChangeFolder,
  onCreateFolder,
  handleFormDataChange,
  isCreatingFolder,
  handleClearFolderSelection,
  disableFolderOption,
  sections,
}) => {
  return (
    <div className="form-main">
      <div className="form-inputs">
        <ZoInputText
          name="name"
          title="Channel Name"
          value={name}
          required={true}
          inputFieldProps={{
            onChange: (e) => {
              handleFormDataChange({
                name: 'name',
                value: e.target.value,
              });
            },
          }}
          focusInput={true}
          onBlur={() => {}}
        />
        <CreatableFolderSelect
          allFolders={sections}
          options={folderOptions}
          selectedOption={selectedFolder}
          onOptionSelected={handleChangeFolder}
          onClearSelection={handleClearFolderSelection}
          onCreateOption={onCreateFolder}
          placeholder="Select a folder"
          className="custom-folder-dropdown"
          label="Assign To Folder"
          isCreatingFolder={isCreatingFolder}
          disableFolderOption={disableFolderOption}
        />
      </div>
      <div className="form-textarea">
        <ZoInputTextArea
          title="Description"
          onChange={(e) => {
            handleFormDataChange({
              name: 'description',
              value: e.target.value,
            });
          }}
          inputFieldProps={{
            value: description,
          }}
          inputTextAreaStyle={{
            height: '96px',
          }}
        />
      </div>
    </div>
  );
};
