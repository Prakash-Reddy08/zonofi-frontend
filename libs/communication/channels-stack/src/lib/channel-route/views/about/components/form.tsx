import { ZoInputText, ZoInputTextArea } from '@zonofi/zo-components';
import React, { useState } from 'react';
import {
  CreatableFolderSelect,
  IFolderOption,
} from './creatable-folder-select';
import './form.scss';
const options: IFolderOption[] = [
  {
    label: 'Telangana',
    value: 'telangana',
    children: [
      { label: 'Kamareddy', value: 'kamareddy' },
      { label: 'Hyderabad', value: 'hyderabad' },
    ],
  },
  {
    label: 'Andhra Pradesh',
    value: 'andhra-pradesh',
    children: [{ label: 'Kurnool', value: 'kurnool' }],
  },
];

export type IChannelDetails = {
  name: string;
  folder: {
    addTo: 'new' | 'existing';
    name: string;
    color?: string;
  };
  description: string;
};
export const Form = () => {
  const [channelDetails, setChannelDetails] = useState<IChannelDetails>({
    name: '',
    folder: {
      addTo: 'new',
      name: '',
      color: '#000000',
    },
    description: '',
  });

  const handleFormDataChange = ({
    name,
    value,
  }: {
    name: string;
    value: string;
  }) => {
    setChannelDetails((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  };

  const [selectedOption, setSelectedOption] = useState<
    IFolderOption | undefined
  >(undefined);

  const handleOptionSelected = (option: IFolderOption) => {
    setSelectedOption(option);
  };
  return (
    <div className="form-main">
      <div className="form-inputs">
        <ZoInputText
          name="name"
          title="Channel Name"
          value={channelDetails.name}
          inputFieldProps={{
            onChange: (e) => {
              handleFormDataChange({
                name: e.target.name,
                value: e.target.value,
              });
            },
          }}
          onBlur={() => {}}
        />
        <CreatableFolderSelect
          options={options}
          selectedOption={selectedOption}
          onOptionSelected={handleOptionSelected}
          onCreateOption={() => {}}
          placeholder="Select a folder"
          className="custom-folder-dropdown"
          label="Assign To Folder"
        />
      </div>
      <div className="form-textarea">
        <ZoInputTextArea
          title="Description"
          value={channelDetails.description}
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
