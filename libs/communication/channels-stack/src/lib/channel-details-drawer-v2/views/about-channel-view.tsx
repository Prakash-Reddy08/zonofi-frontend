import React, { useMemo, useState } from 'react';
import { IconSelector } from '../../channel-route/views/about/components/icon-selector';
import { ZoButton, ZoInputText, ZoInputTextArea } from '@zonofi/zo-components';
import {
  CreatableFolderSelect,
  IFolderOption,
} from '../../channel-route/views/about/components/creatable-folder-select';
import { IChannelDetails } from '../../channel-route/views/tab-navigation';
import { InputPlaceHolder } from '../components/input-place-holder';
import './about-channel-view.scss';
import { SHARED_SVGS } from '@zonofi/shared';
import { useChannelCreation } from '../../channel-route/hooks/useChannelCreation';
import {
  getSelectedPrincipalAccount,
  getUserData,
  getWorkspaceId,
  useAppSelector,
  useCreateChannelMutation,
  useMoveChannelMutation,
} from '@zonofi/seller-rtk-store';
import { ScreenType } from '../channel-details-drawer-v2';
interface AboutChannelViewProps {
  showEditView: boolean;
  channelDetails: IChannelDetails;
  setChannelDetails: React.Dispatch<React.SetStateAction<IChannelDetails>>;
  currentChannelFolderId: string;
  screen: ScreenType;
}
export const AboutChannelView: React.FC<AboutChannelViewProps> = ({
  showEditView,
  channelDetails,
  setChannelDetails,
  currentChannelFolderId,
  screen,
}) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const { inviteId } = useAppSelector(getUserData);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const sellerWorkspaceId = selectedPrincipal.workspaceId;

  const [isEditView, setIsEditView] = useState(showEditView);
  const [updateChannelAPI, updateChannelAPIResponse] =
    useCreateChannelMutation();
  const [moveChannel, moveChannelResponse] = useMoveChannelMutation();
  const onSave = async () => {
    const defaultPayload = {
      workspaceId,
      inviteId: inviteId || '',
      sellerWorkspaceId:
        sellerWorkspaceId === '' ? workspaceId : sellerWorkspaceId,
    };
    if (
      currentChannelFolderId.trim() &&
      channelDetails.folder.value.trim() &&
      currentChannelFolderId !== channelDetails.folder.value
    ) {
      await moveChannel({
        ...defaultPayload,
        body: {
          channelIds: [channelDetails.id],
          folderId: channelDetails.folder.value,
          ...defaultPayload,
        },
      });
    }
    await updateChannelAPI({
      ...defaultPayload,
      id: channelDetails.id,
      channelName: channelDetails.name,
      emojiId: channelDetails.emojiId,
      folderId: channelDetails.folder.value,
    });
    setIsEditView(false);
  };
  const {
    handleIconChange,
    folderOptions,
    handleFolderChange,
    handleFormDataChange,
    handleCreateFolder,
    isCreatingFolder,
    handleClearFolderSelection,
    sections,
  } = useChannelCreation({
    setChannelDetails,
    folderId: channelDetails.folder.value,
  });

  //   const selectedOption = useMemo(() => {
  //     const findFolderOption = (
  //       folderOptions: IFolderOption[]
  //     ): IFolderOption | undefined => {
  //       for (const option of folderOptions) {
  //         if (option.value === channelDetails.folder.value) {
  //           return option;
  //         }
  //         const foundInChildren = findFolderOption(option.children || []);
  //         if (foundInChildren) {
  //           return foundInChildren;
  //         }
  //       }
  //       return undefined;
  //     };

  //     return findFolderOption(folderOptions);
  //   }, [folderOptions, channelDetails]);
  return (
    <div className="tab-about">
      <div className="tab-about-header primary-font-semibold">
        {screen === 'channel' ? 'Channel' : 'Issue'} Details
      </div>
      <div className="details-container">
        <IconSelector
          emojiId={channelDetails.emojiId}
          onChange={handleIconChange}
          disable={!isEditView}
          transactionType={channelDetails.transactionType}
          screen={screen}
        />
        <div className="form-main">
          <div className="form-inputs">
            {!isEditView ? (
              <div className="input-channel-name">
                <InputPlaceHolder
                  label={`${screen === 'channel' ? 'Channel' : 'Issue'} Name`}
                  required={true}
                  value={channelDetails.name}
                  emptyMessage="-"
                />
              </div>
            ) : (
              <ZoInputText
                name="name"
                title={`${screen === 'channel' ? 'Channel' : 'Issue'} Name`}
                value={channelDetails.name}
                required={true}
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
            )}
            {screen === 'channel' ? (
              !isEditView ? (
                <div className="input-assigned-folder">
                  <InputPlaceHolder
                    label="Assign to Folder"
                    value={channelDetails.folder?.label}
                    emptyMessage="-"
                  />
                </div>
              ) : (
                <CreatableFolderSelect
                  allFolders={sections}
                  options={folderOptions}
                  selectedOption={channelDetails.folder}
                  onOptionSelected={handleFolderChange}
                  onClearSelection={handleClearFolderSelection}
                  onCreateOption={handleCreateFolder}
                  placeholder="Select a folder"
                  className="custom-folder-dropdown"
                  label="Assign To Folder"
                  isCreatingFolder={isCreatingFolder}
                  disableFolderOption={false}
                />
              )
            ) : null}
          </div>
          <div className="form-textarea">
            {screen === 'channel' ? (
              !isEditView ? (
                <InputPlaceHolder
                  label="Description"
                  value={channelDetails.description}
                  emptyMessage="-"
                />
              ) : (
                <ZoInputTextArea
                  title="Description"
                  value={channelDetails.description}
                  onChange={(e) => {
                    handleFormDataChange({
                      name: 'description',
                      value: e.target.value,
                    });
                  }}
                  inputTextAreaStyle={{
                    height: '96px',
                  }}
                />
              )
            ) : null}
          </div>
          <div className="edit-button">
            {isEditView ? (
              <div className="save-close-btn primary-font-regular">
                <ZoButton
                  label={'Close'}
                  onClick={() => {
                    setIsEditView(false);
                  }}
                  style={{ backgroundColor: 'transparent', color: '#32A7E8' }}
                  className="close-btn"
                />
                <ZoButton
                  isLoading={
                    updateChannelAPIResponse.isLoading ||
                    moveChannelResponse.isLoading
                  }
                  onClick={onSave}
                  label={'Save'}
                />
              </div>
            ) : (
              <ZoButton
                style={{
                  minWidth: '124px',
                  fontSize: '14px',
                  fontWeight: '600',
                }}
                onClick={() => setIsEditView(true)}
                label={'Edit Details'}
                startIcon={
                  <img
                    src={SHARED_SVGS.EditPencilIconWhite}
                    alt=""
                    width={'20px'}
                    height={'20px'}
                  />
                }
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
