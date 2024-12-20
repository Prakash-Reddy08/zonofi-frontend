import React from 'react';
import './about.scss';
import { IconSelector } from './components/icon-selector';
import { Form } from './components/form';
import { useChannelCreation } from '../../hooks/useChannelCreation';
import { IChannelDetails } from '../tab-navigation';

interface AboutProps {
  setChannelDetails: React.Dispatch<React.SetStateAction<IChannelDetails>>;
  channelDetails: IChannelDetails;
  parentSectionId: string;
}
export const About: React.FC<AboutProps> = ({
  channelDetails,
  parentSectionId,
  setChannelDetails,
}) => {
  const {
    handleIconChange,
    folderOptions,
    handleFolderChange,
    handleFormDataChange,
    handleCreateFolder,
    isCreatingFolder,
    handleClearFolderSelection,
  } = useChannelCreation({ setChannelDetails, parentSectionId });
  return (
    <div className="tab-about">
      <div className="tab-about-header primary-font-semibold">
        Channel Details
      </div>
      <div className="details-container">
        <IconSelector
          emojiId={channelDetails.emojiId}
          onChange={handleIconChange}
        />
        <Form
          selectedFolder={channelDetails.folder}
          description={channelDetails.description}
          folderOptions={folderOptions}
          handleChangeFolder={handleFolderChange}
          name={channelDetails.name}
          handleFormDataChange={handleFormDataChange}
          onCreateFolder={handleCreateFolder}
          isCreatingFolder={isCreatingFolder}
          handleClearFolderSelection={handleClearFolderSelection}
        />
      </div>
    </div>
  );
};
