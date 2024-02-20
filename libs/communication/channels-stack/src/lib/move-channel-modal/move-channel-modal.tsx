import { Modal } from '@mui/material';
import { GradientButton, PlainButton, ThemeContext } from '@zonofi/shared';
import * as React from 'react';
import EmojiPicker from 'emoji-picker-react';
import Icon from 'react-native-easy-icon';
import {
  upsertChannel,
  dispatch,
  getAllChannels,
  getAllFolders,
  getUserData,
  getWorkspace,
  useAppSelector,
  useMoveChannelMutation,
  getSelectedPrincipalAccount,
} from '@zonofi/seller-rtk-store';
import { ChannelNameInput } from '../channel-name-input/channel-name-input';
import { MoveToFolder } from '../move-to-folder/move-to-folder';

export type selectedChannelType = {
  id: string;
  name: string;
  emojiId: string;
  folderId: string | undefined;
};

export interface IMoveChannelModalProps {
  modalOpen: boolean;
  setModalOpen: (val: boolean) => void;
  selectedFolderIdForCreateChannel: string;
  selectedChannelData: selectedChannelType;
}

export const MoveChannelModal = (props: IMoveChannelModalProps) => {
  const {
    modalOpen,
    selectedChannelData,
    selectedFolderIdForCreateChannel,
    setModalOpen,
  } = props;
  const { theme } = React.useContext(ThemeContext);
  const [channelName, setChannelName] = React.useState('');
  const [createClicked, setCreateClicked] = React.useState(false);
  const [selectedFolder, setSelectedFolder] = React.useState('');

  const foldersListData = Object.values(useAppSelector(getAllFolders));
  const allChannels = useAppSelector(getAllChannels);

  const [moveChannel, moveChannelResponse] = useMoveChannelMutation();
  const inviteId = useAppSelector(getUserData).inviteId;
  const workspaceId = useAppSelector(getWorkspace).id;

  const validationError = !channelName && createClicked;
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  const sellerWorkspaceId = selectedPrincipal.workspaceId;

  React.useEffect(() => {
    if (selectedFolderIdForCreateChannel) {
      setSelectedFolder(selectedFolderIdForCreateChannel);
    }
  }, [selectedFolderIdForCreateChannel]);

  React.useEffect(() => {
    if (selectedChannelData.id) {
      setChannelName(selectedChannelData.name);
    }
  }, [selectedChannelData]);

  const handleMoveChannel = () => {
    const payload = {
      workspaceId: workspaceId,
      inviteId: inviteId ? inviteId : '',
      sellerWorkspaceId:
        sellerWorkspaceId === '' ? workspaceId : sellerWorkspaceId,

      body: {
        channelIds: [selectedChannelData.id],
        folderId: selectedFolder,
        inviteId: inviteId ? inviteId : '',
        workspaceId: workspaceId,

        sellerWorkspaceId:
          sellerWorkspaceId === '' ? workspaceId : sellerWorkspaceId,
      },
    };
    moveChannel(payload);
  };

  React.useEffect(() => {
    if (moveChannelResponse.isSuccess) {
      setModalOpen(false);
      const channel = allChannels[selectedChannelData.id];

      dispatch(
        upsertChannel({
          [channel.id]: { ...channel, folderId: selectedFolder },
        })
      );
    }
  }, [moveChannelResponse]);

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
        !channelName && setCreateClicked(true);
        channelName && handleMoveChannel();
      }}
    >
      {channelName ? (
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

  const emojiInput = () => (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        marginTop: 32,
        width: '100%',
      }}
    >
      <div
        style={{
          ...theme.fontConfig.semiBold,
          fontSize: 16,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-start',
          marginBottom: 8,
          color: 'black',
        }}
      >
        Pick Channel icon of your choice
      </div>
      <div>
        {}
        <EmojiPicker
          className="moveChannelModalEmojiPicker"
          height={270}
          previewConfig={{ showPreview: false }}
          width={'100%'}
          searchDisabled={true}
          lazyLoadEmojis={true}
        />
      </div>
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
          Move Channel
        </div>
        {/* <div style={{ ...theme.fontConfig.semiBold, color: '#808285' }}>
          <Icon type="material-community" name="broadcast" size={16} /> Updates
          / <Icon type="material-community" name="airplane" size={16} />{' '}
          Divisions
        </div> */}
      </div>
      <div style={{ cursor: 'pointer' }} onClick={() => setModalOpen(false)}>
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
          width: '40vw',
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
        <ChannelNameInput
          channelName={channelName}
          setCreateClicked={setCreateClicked}
          setChannelName={setChannelName}
          validationError={validationError}
          disableInput={true}
          selectedEmojiId=""
        />
        {/* {emojiInput()} */}
        <MoveToFolder
          folderListData={foldersListData}
          selectedFolder={selectedFolder}
          setSelectedFolder={setSelectedFolder}
        />
        {moveButton()}
      </div>
    );
  };
  return (
    <Modal
      open={modalOpen}
      onClose={() => {}}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '100%',
      }}
      // aria-labelledby="modal-modal-title"
      // aria-describedby="modal-modal-description"
    >
      <ModalContainer></ModalContainer>
    </Modal>
  );
};
