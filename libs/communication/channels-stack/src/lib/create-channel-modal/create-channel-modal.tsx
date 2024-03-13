import React, { useEffect, useState, useContext } from 'react';
import { Modal } from '@mui/material';
import Icon from 'react-native-easy-icon';
import {
  GradientButton,
  PlainButton,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import {
  CreateChannelRequest,
  upsertChannel,
  dispatch,
  getAllFolders,
  getUserData,
  getWorkspace,
  updateCurrentChannel,
  useAppSelector,
  useCreateChannelMutation,
  getSelectedPrincipalAccount,
} from '@zonofi/seller-rtk-store';
import { ChannelNameInput } from '../channel-name-input/channel-name-input';
import './styles.css';
import emojiData from '@emoji-mart/data';
import Picker from '@emoji-mart/react';
import { SelectedChannelType } from '../channel-side-panel-list/channels-side-panel-list';
import { colorShadeConfig } from '../channel-side-panel-list/colorConfig';
import { getChannelPathMetaData } from '@zonofi/comms-helpers';

export interface ICreateChannelModalProps {
  createModalOpen: boolean;
  setCreateModalOpen: (val: boolean) => void;
  addChannelMembersModalOpen?: (val: boolean) => void;
  selectedFolderIdForCreateChannel?: string;
  isRenameModal?: true;
  channelData?: SelectedChannelType;
}

export const CreateChannelModal = (props: ICreateChannelModalProps) => {
  const { theme } = useContext(ThemeContext);
  const [channelName, setChannelName] = useState('');
  const [createClicked, setCreateClicked] = useState(false);
  const [selectedFolder, setSelectedFolder] = useState('');
  const [selectedEmojiId, setSelectedEmojiId] = useState('');

  const [createChannel, createChannelResponse] = useCreateChannelMutation();
  const inviteId = useAppSelector(getUserData).inviteId;
  const workspaceId = useAppSelector(getWorkspace).id;
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  const sellerWorkspaceId = selectedPrincipal.workspaceId;

  const folderList = useAppSelector(getAllFolders);
  const folderListData = Object.values(useAppSelector(getAllFolders));

  useEffect(() => {
    if (createChannelResponse.isSuccess) {
      props.addChannelMembersModalOpen &&
        props.addChannelMembersModalOpen(true);
      props.setCreateModalOpen(false);
      const channel = createChannelResponse?.data;
      dispatch(updateCurrentChannel(channel?.id));
      dispatch(upsertChannel({ [channel.id]: channel }));
    }
  }, [createChannelResponse]);

  useEffect(() => {
    if (props.selectedFolderIdForCreateChannel) {
      setSelectedFolder(props.selectedFolderIdForCreateChannel);
    }
  }, [props.selectedFolderIdForCreateChannel]);

  useEffect(() => {
    if (props.isRenameModal) {
      props.channelData?.name && setChannelName(props.channelData?.name);
      props.channelData?.emojiId &&
        setSelectedEmojiId(props.channelData?.emojiId);
    }
  }, [props]);

  const modalContainerStyle: React.CSSProperties = {
    background: 'white',
    width: '640px',
    borderRadius: '10px',
    height: '80vh',
    padding: '32px',
    overflowY: 'scroll',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'space-between',
  };

  const createButtonContainerStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '16px',
    cursor: 'pointer',
  };

  const emojiInputContainerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    marginTop: '32px',
    width: '100%',
  };

  const emojiInputLabelStyle: React.CSSProperties = {
    ...theme.fontConfig.semiBold,
    fontSize: '16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginBottom: '8px',
    color: 'black',
  };
  const emojiSelectorComponentStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  };

  const modalHeaderContainerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '24px',
    width: '100%',
  };

  const modalTitleStyle: React.CSSProperties = {
    fontFamily: theme.fontConfig.bold.fontFamily,
    fontSize: '24px',
    color: 'black',
  };

  const modalSubtitleStyle: React.CSSProperties = {
    ...theme.fontConfig.semiBold,
  };

  const closeIconContainerStyle: React.CSSProperties = {
    cursor: 'pointer',
  };

  const handleCreateChannel = () => {
    const payload: CreateChannelRequest = {
      workspaceId: workspaceId,
      inviteId: inviteId ? inviteId : '',
      channelName: channelName,
      folderId: selectedFolder,
      emojiId: selectedEmojiId,
      id: props.channelData?.id,
      sellerWorkspaceId:
        sellerWorkspaceId === '' ? workspaceId : sellerWorkspaceId,
    };
    createChannel(payload);
  };

  const channelPathMetaData = getChannelPathMetaData(
    folderList,
    props?.selectedFolderIdForCreateChannel || ''
  );

  console.log('channelPathMetaData: ', channelPathMetaData);
  console.log('props: ', props);

  const renderPath = () => {
    return (
      <>
        <span
          style={{
            ...theme.fontConfig.semiBold,
            fontSize: 12,
            letterSpacing: '0.4px',
            display: 'flex',
            alignItems: 'center',
            color: colors.gray.primary,
          }}
        >
          {channelPathMetaData?.map((item) => {
            if (item?.parentId) {
              return (
                <>
                  /&nbsp;
                  <Icon
                    name="folder"
                    size={18}
                    color={
                      colorShadeConfig[channelPathMetaData?.[0]?.colorCode]?.[
                        Number(item?.shadeVariation)
                      ]
                    }
                    type="ionicon"
                  />
                  &nbsp;{item?.name}
                </>
              );
            }
            return (
              <>
                <Icon
                  name="megaphone"
                  size={18}
                  color={item.colorCode ? item.colorCode : '#5995C7'}
                  type="foundation"
                />
                &nbsp;{item?.name}&nbsp;
              </>
            );
          })}
        </span>
      </>
    );
  };

  const getPathFormat = () => {
    const parentFolderExists = folderListData.find(
      (item) => item.id === props.selectedFolderIdForCreateChannel
    )?.parentId;
    let f1;
    let f2;
    if (parentFolderExists) {
      const parentFolderId = folderListData.find(
        (item) => item.id === props.selectedFolderIdForCreateChannel
      )?.parentId;
      f1 = folderListData.find((item) => item.id === parentFolderId)?.name;
      f2 = folderListData.find(
        (item) => item.id === props.selectedFolderIdForCreateChannel
      )?.name;
    } else {
      f1 = folderListData.find(
        (item) => item.id === props.selectedFolderIdForCreateChannel
      )?.name;
      f2 = null;
    }
    return { f1, f2 };
  };

  const createButton = () => (
    <div
      style={createButtonContainerStyle}
      onClick={(event) => {
        (!channelName || !selectedEmojiId) && setCreateClicked(true);
        channelName && selectedEmojiId && handleCreateChannel();
      }}
    >
      {channelName && selectedEmojiId ? (
        <GradientButton
          width="360px"
          height="56px"
          text={props.isRenameModal ? 'Rename' : 'Create'}
        />
      ) : (
        <PlainButton
          color="#DFE0E0"
          textColor="#808285"
          width="360px"
          height="56px"
          text={props.isRenameModal ? 'Rename' : 'Create'}
        />
      )}
    </div>
  );

  const emojiInput = () => (
    <div style={emojiInputContainerStyle}>
      <div style={emojiInputLabelStyle}>Pick Channel icon of your choice</div>
      <div className="emojiPickContainer" style={emojiSelectorComponentStyle}>
        <Picker
          onEmojiSelect={(val: any) => {
            setSelectedEmojiId(val.unified);
          }}
          title="Pick your emoji"
          theme="light"
          emoji="point_up"
          emojiButtonSize={30}
          emojiSize={16}
          perLine={18}
          data={emojiData}
          previewPosition={'none'}
        />
      </div>
    </div>
  );

  const childPathRender = () => (
    <>
      / <Icon type="material-community" name="airplane" size={16} />{' '}
      {getPathFormat().f2}{' '}
    </>
  );

  const modalHeader = () => (
    <div style={modalHeaderContainerStyle}>
      <div>
        <div style={modalTitleStyle}>
          {props.isRenameModal ? 'Rename' : 'Add'} Channel
        </div>
        {props.selectedFolderIdForCreateChannel && (
          <div style={modalSubtitleStyle}>
            {/* <Icon type="material-community" name="broadcast" size={16} />{' '}
            {getPathFormat().f1}
            {getPathFormat().f2 && childPathRender()} */}
            {renderPath()}
          </div>
        )}
      </div>
      <div
        style={closeIconContainerStyle}
        onClick={() => props.setCreateModalOpen(false)}
      >
        <Icon type="antdesign" name="closecircle" color="#808285" size={32} />
      </div>
    </div>
  );

  const ModalContainer = () => (
    <div style={modalContainerStyle}>
      {modalHeader()}

      <ChannelNameInput
        channelName={channelName}
        setCreateClicked={setCreateClicked}
        setChannelName={setChannelName}
        validationError={(!channelName || !selectedEmojiId) && createClicked}
        selectedEmojiId={selectedEmojiId}
      />
      {emojiInput()}
      {/* <MoveToFolder
        folderListData={[...foldersListResponse.data]}
        selectedFolder={selectedFolder}
        setSelectedFolder={setSelectedFolder}
      /> */}
      {createButton()}
    </div>
  );

  return (
    <Modal
      open={props.createModalOpen}
      onClose={() => {
        console.log('');
      }}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '100%',
      }}
    >
      <ModalContainer />
    </Modal>
  );
};

export default CreateChannelModal;
