import { Modal } from '@mui/material';
import { GradientButton, PlainButton, ThemeContext } from '@zonofi/shared';
import * as React from 'react';
import Icon from 'react-native-easy-icon';
import {
  getUserData,
  getWorkspace,
  useAppSelector,
  useCreateFolderMutation,
  useLazyGetFoldersQuery,
} from '@zonofi/seller-rtk-store';
import { FolderNameInput } from '../folder-name-input/folder-name-input';
import { MoveToFolder } from '../move-to-folder/move-to-folder';
import { selectedFolderType } from '../channel-side-panel-list/channels-side-panel-list';

export interface ICreateFolderModalProps {
  createModalOpen: boolean;
  setCreateModalOpen: (val: boolean) => void;
  isSubFolder?: boolean;
  selectedFolderIdForCreateSubFolder?: string;
  isRenameFolder?: boolean;
  folderData?: selectedFolderType;
}

export const CreateFolderModal = (props: ICreateFolderModalProps) => {
  const { theme } = React.useContext(ThemeContext);
  const [folderName, setFolderName] = React.useState('');
  const [createClicked, setCreateClicked] = React.useState(false);
  const [selectedFolder, setSelectedFolder] = React.useState('');
  const [getFolders, foldersListResponse] = useLazyGetFoldersQuery();

  const [createFolder, createFolderResponse] = useCreateFolderMutation();
  const inviteId = useAppSelector(getUserData).inviteId || '';

  const workspaceId = useAppSelector(getWorkspace).id;

  const validationError = !folderName && createClicked;

  React.useEffect(() => {
    if (createFolderResponse.isSuccess) {
      props.setCreateModalOpen(false);
    }
  }, [createFolderResponse]);

  React.useEffect(() => {
    const payload = { inviteId, workspaceId };
    getFolders(payload);
  }, []);

  React.useEffect(() => {
    if (props.selectedFolderIdForCreateSubFolder) {
      setSelectedFolder(props.selectedFolderIdForCreateSubFolder);
    }
  }, [props.selectedFolderIdForCreateSubFolder]);

  React.useEffect(() => {
    if (props.isRenameFolder) {
      setFolderName(props.folderData.name);
    }
  }, []);

  const handleCreateChannel = () => {
    const payload = {
      workspaceId: workspaceId,
      inviteId,
      body: { name: folderName, id: props?.folderData?.id },
    };
    const payload2 = {
      workspaceId: workspaceId,
      inviteId,
      body: { name: folderName, parentId: selectedFolder },
    };
    createFolder(selectedFolder ? payload2 : payload);
  };

  const createButton = () => (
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
        <GradientButton
          width="360px"
          height="56px"
          text={props.isRenameFolder ? 'Rename' : 'Create'}
        />
      ) : (
        <PlainButton
          color="#DFE0E0"
          textColor="#808285"
          width="360px"
          height="56px"
          text={props.isRenameFolder ? 'Rename' : 'Create'}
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
          {props.isRenameFolder ? 'Rename' : 'Add'} Folder
        </div>
      </div>
      <div
        style={{ cursor: 'pointer' }}
        onClick={() => props.setCreateModalOpen(false)}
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
          height: props.isSubFolder ? '50vh' : '30vh',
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
        />
        {props.isSubFolder && !props.isRenameFolder && (
          <MoveToFolder
            folderListData={[
              ...foldersListResponse.data.filter((item) => !item.parentId),
            ]}
            selectedFolder={selectedFolder}
            setSelectedFolder={setSelectedFolder}
          />
        )}
        {createButton()}
      </div>
    );
  };
  return (
    <Modal
      open={props.createModalOpen}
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
