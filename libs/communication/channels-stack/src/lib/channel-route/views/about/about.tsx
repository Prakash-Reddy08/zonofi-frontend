import React from 'react';
import './about.scss';
import { IconSelector } from './components/icon-selector';
import { Form } from './components/form';
import { useChannelCreation } from '../../hooks/useChannelCreation';
import { IChannelDetails } from '../tab-navigation';
import { IFolderOption } from './components/creatable-folder-select';

interface AboutProps {
  setChannelDetails: React.Dispatch<React.SetStateAction<IChannelDetails>>;
  channelDetails: IChannelDetails;
  folderId: string;
  disableFolderOption: boolean;
  selectedFolderOption: IFolderOption;
}
export const About: React.FC<AboutProps> = ({
  channelDetails,
  folderId,
  setChannelDetails,
  disableFolderOption,
  selectedFolderOption,
}) => {
  const {
    handleIconChange,
    folderOptions,
    handleFolderChange,
    handleFormDataChange,
    handleCreateFolder,
    isCreatingFolder,
    handleClearFolderSelection,
    sections,
  } = useChannelCreation({ setChannelDetails, folderId });
  return (
    <div className="tab-about">
      <div className="tab-about-header primary-font-semibold">
        Channel Details
      </div>
      <div className="details-container">
        <IconSelector
          emojiId={channelDetails.emojiId}
          onChange={handleIconChange}
          screen="channel"
        />
        <Form
          sections={sections}
          selectedFolder={channelDetails.folder}
          description={channelDetails.description}
          folderOptions={folderOptions}
          handleChangeFolder={handleFolderChange}
          name={channelDetails.name}
          handleFormDataChange={handleFormDataChange}
          onCreateFolder={handleCreateFolder}
          isCreatingFolder={isCreatingFolder}
          handleClearFolderSelection={handleClearFolderSelection}
          disableFolderOption={disableFolderOption}
        />
      </div>
    </div>
  );
};
