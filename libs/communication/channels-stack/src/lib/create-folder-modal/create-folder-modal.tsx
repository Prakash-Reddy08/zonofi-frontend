import { Modal } from '@mui/material';
import { GradientButton, PlainButton, ThemeContext } from '@zonofi/shared';
import * as React from 'react';
import Icon from 'react-native-easy-icon';
import {
  dispatch,
  getAllFolders,
  getSelectedPrincipalAccount,
  getUserData,
  getWorkspace,
  updateFolders,
  useAppSelector,
  useCreateFolderMutation,
} from '@zonofi/seller-rtk-store';
import { FolderNameInput } from '../folder-name-input/folder-name-input';
import { MoveToFolder } from '../move-to-folder/move-to-folder';
import { selectedFolderType } from '../channel-side-panel-list/channels-side-panel-list';
import { select } from 'd3';
import { truncate } from 'lodash';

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
  const [isNameAlreadyExists, setIsNameAlreadyExists] = React.useState(false);
  const foldersListData = Object.values(useAppSelector(getAllFolders));
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  const [createFolder, createFolderResponse] = useCreateFolderMutation();
  const inviteId = useAppSelector(getUserData).inviteId || '';

  const workspaceId = useAppSelector(getWorkspace).id;

  const validationError = (!folderName && createClicked) || isNameAlreadyExists;

  React.useEffect(() => {
    if (createFolderResponse.isSuccess) {
      props.setCreateModalOpen(false);
      const folder = createFolderResponse?.data;
      dispatch(updateFolders([folder]));
    }
  }, [createFolderResponse]);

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
    let validate = true;

    Object.values(foldersListData).forEach((item) => {
      if (item.name === folderName) {
        validate = false;
      }
      item.subFolders?.forEach((i) => {
        if (i.name === folderName) {
          validate = false;
        }
      });
    });
    if (!validate) {
      setIsNameAlreadyExists(true);
    }
    if (validate) {
      const payload = {
        workspaceId: workspaceId,
        inviteId,
        body: {
          name: folderName,
          id: props?.folderData?.id,
          sellerWorkspaceId:
            selectedPrincipal?.workspaceId === ''
              ? workspaceId
              : selectedPrincipal?.workspaceId,
        },
      };
      const payload2 = {
        workspaceId: workspaceId,
        inviteId,
        body: {
          name: folderName,
          parentId: selectedFolder,
          sellerWorkspaceId:
            selectedPrincipal?.workspaceId === ''
              ? workspaceId
              : selectedPrincipal?.workspaceId,
        },
      };
      createFolder(selectedFolder ? payload2 : payload);
    }
  };

  const createButton = () => {
    let validate = false;

    if (folderName) {
      validate = true;
    }

    if (folderName && props.isSubFolder && !selectedFolder) {
      validate = false;
    }
    return (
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
        {validate ? (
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
  };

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
          {props.isRenameFolder ? 'Rename' : 'Add '}
          {props.isSubFolder ? 'Sub-folder' : 'Folder '}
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
          isNameAlreadyExists={isNameAlreadyExists}
        />
        {props.isSubFolder && !props.isRenameFolder && (
          <MoveToFolder
            folderListData={[
              ...foldersListData.filter((item) => !item.parentId),
            ]}
            selectedFolder={selectedFolder}
            setSelectedFolder={setSelectedFolder}
            validationError={
              props.isSubFolder && !selectedFolder && createClicked
            }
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
