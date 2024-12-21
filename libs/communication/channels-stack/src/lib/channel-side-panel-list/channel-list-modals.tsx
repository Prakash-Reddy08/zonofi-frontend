import React from 'react';
import CreateChannelModal from '../create-channel-modal/create-channel-modal';
import { CreateFolderModal } from '../create-folder-modal/create-folder-modal';
import { MoveChannelModal } from '../move-channel-modal/move-channel-modal';
import { MoveFolderModal } from '../move-folder-modal/move-folder-modal';
import {
  dispatch,
  getAllChannels,
  getSelectedPrincipalAccount,
  getUserData,
  getWorkspaceId,
  updateCurrentChannel,
  useAppSelector,
  useDeleteFolderV2Mutation,
} from '@zonofi/seller-rtk-store';
import {
  SelectedChannelType,
  SelectedFolderType,
} from './channels-side-panel-list';
import { WarningModal } from '@zonofi/shared';
import { CreateRoutesChannel } from '../channel-route/create-routes-channel';
import { IFolderOption } from '../channel-route/views/about/components/creatable-folder-select';

interface ChannelListModalsProps {
  moveFolderModalOpen: boolean;
  setMoveFolderModalOpen: (val: boolean) => void;
  selectedFolderData: SelectedFolderType;
  selectedMoveFolderId: string;
  moveChannelModalOpen: boolean;
  setMoveChannelModalOpen: (val: boolean) => void;
  selectedChannelData: SelectedChannelType;
  renameFolderModalOpen: boolean;
  setRenameFolderModalOpen: (val: boolean) => void;
  renameSubfolderOpen: boolean;
  setRenameSubfolderOpen: (val: boolean) => void;
  renameChannelModalOpen: boolean;
  setRenameChannelModalOpen: (val: boolean) => void;
  warningModalOpen: boolean;
  setWarningModalOpen: (val: boolean) => void;
  selectedPopupAction: 'create-folder' | 'create-channel' | undefined;
  setSelectedPopupAction: React.Dispatch<
    React.SetStateAction<'create-folder' | 'create-channel' | undefined>
  >;
  selectedSectionId: string | undefined;
  selectedFolderOption: IFolderOption;
  disableFolderOption: boolean;
  sectionName: string;
  selectedFolderId: string | undefined;
}

export const ChannelListModals: React.FC<ChannelListModalsProps> = ({
  moveFolderModalOpen,
  setMoveFolderModalOpen,
  selectedFolderData,
  selectedMoveFolderId,
  moveChannelModalOpen,
  setMoveChannelModalOpen,
  selectedChannelData,
  renameFolderModalOpen,
  setRenameFolderModalOpen,
  renameSubfolderOpen,
  setRenameSubfolderOpen,
  renameChannelModalOpen,
  setRenameChannelModalOpen,
  warningModalOpen,
  setWarningModalOpen,
  selectedPopupAction,
  setSelectedPopupAction,
  selectedSectionId,
  disableFolderOption,
  selectedFolderOption,
  sectionName,
  selectedFolderId,
}) => {
  const inviteId = useAppSelector(getUserData).inviteId || '';
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const [deleteFolder, deleteFolderResponse] = useDeleteFolderV2Mutation();
  const channelListData = useAppSelector(getAllChannels);

  React.useEffect(() => {
    if (deleteFolderResponse.isSuccess) {
      dispatch(updateCurrentChannel(Object.keys(channelListData)[0]));
      setWarningModalOpen(false);
      // props.onClose();
    }
  }, [deleteFolderResponse]);
  console.log(selectedSectionId, selectedPopupAction, 'sectionIdSelected');
  return (
    <>
      <MoveFolderModal
        modalOpen={moveFolderModalOpen}
        setModalOpen={setMoveFolderModalOpen}
        isSubFolder={false}
        selectedFolderData={selectedFolderData}
        selectedMoveFolderId={selectedMoveFolderId}
      />
      <MoveChannelModal
        modalOpen={moveChannelModalOpen}
        setModalOpen={setMoveChannelModalOpen}
        selectedFolderIdForCreateChannel={selectedMoveFolderId}
        selectedChannelData={selectedChannelData}
      />
      <CreateFolderModal
        createModalOpen={renameFolderModalOpen}
        setCreateModalOpen={setRenameFolderModalOpen}
        isRenameFolder={true}
        isSubFolder={renameSubfolderOpen}
        setRenameSubfolderOpen={setRenameSubfolderOpen}
        folderData={{
          name: selectedFolderData.name,
          id: selectedFolderData.id,
          isEmpty: true,
          colorCode: selectedFolderData.colorCode,
          shadeVariation: selectedFolderData.shadeVariation,
          parentId: selectedFolderData.parentId,
        }}
      />
      <CreateChannelModal
        createModalOpen={renameChannelModalOpen}
        setCreateModalOpen={setRenameChannelModalOpen}
        isRenameModal={true}
        channelData={selectedChannelData}
        selectedFolderIdForCreateChannel={selectedChannelData.folderId}
      />
      <WarningModal
        open={warningModalOpen}
        onClose={() => {
          setWarningModalOpen(false);
        }}
        heading="Delete Folder"
        content={
          'Are you sure, you want to delete folder? This action cannot be undone.'
        }
        cancelButton={{
          text: 'Cancel',
          onPress: () => {
            setWarningModalOpen(false);
          },
        }}
        primaryButton={{
          text: 'Delete Folder',
          onPress: () => {
            deleteFolder({
              workspaceId,
              folderId: selectedFolderData.id,
              inviteId,
              sellerWorkspaceId:
                selectedPrincipal?.principalWorkspaceId || workspaceId,
            });
          },
        }}
        primaryButtonColors={['#C93532', '#C93532']}
      />
      {selectedPopupAction === 'create-channel' &&
        selectedSectionId &&
        selectedFolderId && (
          <CreateRoutesChannel
            createDrawerOpen={selectedPopupAction === 'create-channel'}
            setCreateDrawerOpen={() => setSelectedPopupAction(undefined)}
            folderId={selectedFolderId}
            disableFolderOption={disableFolderOption}
            selectedFolderOption={selectedFolderOption}
            sectionName={sectionName}
          />
        )}
    </>
  );
};
