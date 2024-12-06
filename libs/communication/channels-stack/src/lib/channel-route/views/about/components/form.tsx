import { ZoInputText, ZoInputTextArea } from '@zonofi/zo-components';
import React, { useState } from 'react';
import {
  CreatableFolderSelect,
  IFolderOption,
} from './creatable-folder-select';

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
  }) => {};

  const [selectedOption, setSelectedOption] = useState<
    IFolderOption | undefined
  >(undefined);

  const handleOptionSelected = (option: IFolderOption) => {
    setSelectedOption(option);
  };
  return (
    <div>
      <ZoInputText
        name="channelname"
        title="Channel Name"
        value={channelDetails.name}
        onBlur={() => {}}
      />
      <ZoInputText
        name="folder"
        title="Add to new or existing folder"
        value={channelDetails.name}
        onBlur={() => {}}
      />
      <ZoInputTextArea
        title="Description"
        value={channelDetails.name}
        onChange={() => {}}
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
  );
};
