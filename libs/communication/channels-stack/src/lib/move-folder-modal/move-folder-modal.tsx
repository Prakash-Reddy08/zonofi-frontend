import { Modal } from '@mui/material';
import { GradientButton, PlainButton, ThemeContext } from '@zonofi/shared';
import * as React from 'react';
import Icon from 'react-native-easy-icon';
import {
  getAllFolders,
  getSelectedPrincipalAccount,
  getUserData,
  getWorkspace,
  useAppSelector,
  useCreateFolderMutation,
  useMoveFolderMutation,
} from '@zonofi/seller-rtk-store';
import { FolderNameInput } from '../folder-name-input/folder-name-input';
import { MoveToFolder } from '../move-to-folder/move-to-folder';
import { selectedFolderType } from '../channel-side-panel-list/channels-side-panel-list';

export interface IMoveFolderModalProps {
  modalOpen: boolean;
  setModalOpen: (val: boolean) => void;
  isSubFolder?: boolean;
  selectedFolderData: selectedFolderType;
  selectedMoveFolderId: string;
}

export const MoveFolderModal = (props: IMoveFolderModalProps) => {
  const { theme } = React.useContext(ThemeContext);
  const [folderName, setFolderName] = React.useState('');
  const [createClicked, setCreateClicked] = React.useState(false);
  const [selectedFolder, setSelectedFolder] = React.useState('');
  const foldersListData = Object.values(useAppSelector(getAllFolders));

  const [moveFolder, moveFolderResponse] = useMoveFolderMutation();
  const inviteId = useAppSelector(getUserData).inviteId || '';

  const workspaceId = useAppSelector(getWorkspace).id;

  const validationError = !folderName && createClicked;
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  const sellerWorkspaceId = selectedPrincipal.workspaceId;

  React.useEffect(() => {
    if (moveFolderResponse.isSuccess) {
      props.setModalOpen(false);
    }
  }, [moveFolderResponse]);

  React.useEffect(() => {
    setFolderName(props.selectedFolderData.name);
  }, [props.selectedFolderData]);

  const handleCreateChannel = () => {
    const payload = {
      workspaceId: workspaceId,
      inviteId,
      body: {
        name: folderName,
        sellerWorkspaceId:
          sellerWorkspaceId === '' ? workspaceId : sellerWorkspaceId,
      },
    };
    const payload2 = {
      workspaceId: workspaceId,
      inviteId,

      body: {
        childFolderIds: [props.selectedFolderData.id],
        folderId: selectedFolder,
        sellerWorkspaceId:
          sellerWorkspaceId === '' ? workspaceId : sellerWorkspaceId,
      },
    };
    moveFolder(selectedFolder ? payload2 : payload);
  };

  React.useEffect(() => {
    if (props.selectedMoveFolderId)
      setSelectedFolder(props.selectedMoveFolderId);
  }, [props.selectedMoveFolderId]);

  const moveButton = () => (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
        cursor: 'pointer',
      }}
      onClick={(event) => {
        !folderName && setCreateClicked(true);
        folderName && handleCreateChannel();
      }}
    >
      {folderName ? (
        <GradientButton width="360px" height="56px" text="Move" />
      ) : (
        <PlainButton
          color="#DFE0E0"
          textColor="#808285"
          width="360px"
          height="56px"
          text="Move"
        />
      )}
    </div>
  );

  const modalHeader = () => (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 24,
        width: '100%',
      }}
    >
      <div>
        <div
          style={{
            fontFamily: theme.fontConfig.bold.fontFamily,
            fontSize: 24,
            color: 'black',
          }}
        >
          Move Folder
        </div>
      </div>
      <div
        style={{ cursor: 'pointer' }}
        onClick={() => props.setModalOpen(false)}
      >
        {' '}
        <Icon type="antdesign" name="closecircle" color="#808285" size={32} />
      </div>
    </div>
  );

  const ModalContainer = () => {
    return (
      <div
        style={{
          background: 'white',
          width: '30vw',
          borderRadius: 10,
          height: '50vh',
          padding: 32,
          overflowY: 'scroll',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {modalHeader()}
        <FolderNameInput
          channelName={folderName}
          setCreateClicked={setCreateClicked}
          setChannelName={setFolderName}
          validationError={validationError}
          disableInput={true}
        />
        <MoveToFolder
          folderListData={[...foldersListData.filter((item) => !item.parentId)]}
          selectedFolder={selectedFolder}
          setSelectedFolder={setSelectedFolder}
        />
        {moveButton()}
      </div>
    );
  };
  return (
    <Modal
      open={props.modalOpen}
      onClose={() => {}}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '100%',
      }}
    >
      <ModalContainer></ModalContainer>
    </Modal>
  );
};
