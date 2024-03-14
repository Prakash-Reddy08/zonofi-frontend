import { Modal } from '@mui/material';
import { GradientButton, PlainButton, ThemeContext } from '@zonofi/shared';
import * as React from 'react';
import Icon from 'react-native-easy-icon';
import {
  StoredFolder,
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
import { SelectedFolderType } from '../channel-side-panel-list/channels-side-panel-list';
import { colorShadeConfig } from '../channel-side-panel-list/colorConfig';
import { View } from 'react-native';

export interface ICreateFolderModalProps {
  createModalOpen: boolean;
  setCreateModalOpen: (val: boolean) => void;
  isSubFolder?: boolean;
  selectedFolderIdForCreateSubFolder?: string;
  isRenameFolder?: boolean;
  folderData?: SelectedFolderType;
  setRenameSubfolderOpen?: (val: boolean) => void;
}
type MyTuple = [number, React.Dispatch<React.SetStateAction<number>>];

export const CreateFolderModal = (props: ICreateFolderModalProps) => {
  const { theme } = React.useContext(ThemeContext);
  const [folderName, setFolderName] = React.useState('');
  const [createClicked, setCreateClicked] = React.useState(false);
  const [selectedFolder, setSelectedFolder] = React.useState('');
  const [folderColor, setFolderColor] = React.useState('');
  const [
    subfolderColorVariationIndex,
    setSubfolderColorVariationIndex,
  ]: MyTuple = React.useState(-1);

  const [isNameAlreadyExists, setIsNameAlreadyExists] = React.useState(false);
  const foldersListData = Object.values(useAppSelector(getAllFolders));
  const folderObjectMap: Record<string, StoredFolder> =
    useAppSelector(getAllFolders);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  const [createFolder, createFolderResponse] = useCreateFolderMutation();
  const inviteId = useAppSelector(getUserData).inviteId || '';

  const workspaceId = useAppSelector(getWorkspace).id;

  const validationError = (!folderName && createClicked) || isNameAlreadyExists;

  const moveToFolderValidation =
    props.isSubFolder && !selectedFolder && createClicked;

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
    return () => {
      props.setRenameSubfolderOpen && props.setRenameSubfolderOpen(false);
    };
  }, []);

  React.useEffect(() => {
    return () => setIsNameAlreadyExists(false);
  }, []);

  React.useEffect(() => {
    if (props.isRenameFolder) {
      props?.folderData?.name && setFolderName(props.folderData.name);
      props.folderData?.colorCode &&
        setFolderColor(props.folderData?.colorCode);
      props.folderData?.parentId &&
        setSelectedFolder(props.folderData?.parentId);
      setSubfolderColorVariationIndex(
        Number(props?.folderData?.shadeVariation)
      );
    }
  }, [props.folderData]);

  const handleCreateChannel = () => {
    let validate = true;

    Object.values(foldersListData).forEach((item) => {
      if (item.name === folderName && item.id !== props?.folderData?.id) {
        validate = false;
      }
      item.subFolders?.forEach((i) => {
        if (i.name === folderName && item.id !== props?.folderData?.id) {
          validate = false;
        }
      });
    });
    if (!validate) {
      setIsNameAlreadyExists(true);
    }
    // if (!folderColor) {
    //   validate = false;
    // }
    if (validate) {
      const payload = {
        workspaceId: workspaceId,
        inviteId,
        body: {
          name: folderName,
          id: props?.folderData?.id,
          colorCode: folderColor,
          shadeVariation: subfolderColorVariationIndex,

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
          colorCode: folderColor,

          shadeVariation: subfolderColorVariationIndex,
          sellerWorkspaceId:
            selectedPrincipal?.workspaceId === ''
              ? workspaceId
              : selectedPrincipal?.workspaceId,
        },
      };
      createFolder(props.isRenameFolder ? payload : payload2);
    }
  };

  const colorSelection = () => {
    const mainFolderColors = [
      '#52B748',
      '#A69065',
      '#367BBB',
      '#F0A802',
      '#9F48A0',
      '#547CEC',
      '#D9454A',
      '#54B8BB',
      '#996B4B',
      '#409598',
      '#DA7232',
    ];

    const selectedColorBorderStyle = {
      borderStyle: 'solid',
      borderColor: '#FF5161',
      borderWidth: 1,
    };
    let colors = [];

    if (
      props.isSubFolder &&
      (props.selectedFolderIdForCreateSubFolder || props.folderData?.parentId)
    ) {
      const parentId: string =
        props.selectedFolderIdForCreateSubFolder ||
        props.folderData?.parentId ||
        '';
      const mainFolderColorCode = folderObjectMap[parentId].colorCode;
      let subFolderColors = [];
      subFolderColors = colorShadeConfig[mainFolderColorCode];

      colors = subFolderColors;
    } else {
      colors = mainFolderColors;
    }
    return (
      <div
        style={{
          marginTop: 32,
          marginBottom: 42,
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            color: 'black',
            ...theme.fontConfig.semiBold,
            fontSize: 16,
            width: '100%',
          }}
        >
          {' '}
          Pick a folder icon colour of your choice{' '}
        </div>
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            width: '100%',
            marginTop: 10,
          }}
        >
          {colors?.map((clor, index) => {
            return (
              <>
                {clor === folderColor ||
                index === subfolderColorVariationIndex ? (
                  <View style={{ position: 'relative' }}>
                    <Icon
                      type="octicon"
                      name="check"
                      color={'#FFFFFF'}
                      size={18}
                      style={{
                        position: 'absolute',
                        left: '8px',
                        top: '7px',
                      }}
                    />
                  </View>
                ) : null}
                <span
                  onClick={() => {
                    if (props.isSubFolder) {
                      setSubfolderColorVariationIndex(index);
                    } else {
                      setFolderColor(clor);
                    }
                  }}
                  style={{
                    width: 32,
                    height: 29,
                    marginRight: 12,
                    backgroundColor: clor,
                    borderRadius: '50%',
                    cursor: 'pointer',

                    display: 'inline-block',
                    ...(clor === folderColor ||
                    index === subfolderColorVariationIndex
                      ? selectedColorBorderStyle
                      : {}),
                  }}
                ></span>
              </>
            );
          })}
        </div>
      </div>
    );
  };

  const createButton = () => {
    let validate = false;

    if (folderName) {
      validate = true;
    }

    if (
      folderName &&
      props.isSubFolder &&
      !selectedFolder &&
      !props.isRenameFolder
    ) {
      validate = false;
    }

    if (
      folderName &&
      !folderColor &&
      !props.isSubFolder &&
      !props.isRenameFolder
    ) {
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
          if (!validate) {
            (!folderName || (props.isSubFolder && !selectedFolder)) &&
              setCreateClicked(true);
            !props.isSubFolder &&
              !props.isRenameFolder &&
              folderName &&
              !folderColor &&
              setCreateClicked(true);
          } else {
            !folderName && setCreateClicked(true);
            folderName && handleCreateChannel();
          }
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
          {props.isRenameFolder ? 'Rename ' : 'Add '}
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
          height: props.isSubFolder ? '50vh' : '40vh',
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
          isSubFolder={props?.isSubFolder}
        />
        {colorSelection()}
        {props.isSubFolder && !props.isRenameFolder && (
          <MoveToFolder
            folderListData={[
              ...foldersListData.filter((item) => !item.parentId),
            ]}
            selectedFolder={selectedFolder}
            setSelectedFolder={setSelectedFolder}
            validationError={moveToFolderValidation}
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
