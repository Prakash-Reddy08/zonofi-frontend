import { Modal } from '@mui/material';
import { GradientButton, PlainButton, ThemeContext } from '@zonofi/shared';
import * as React from 'react';
import EmojiPicker, { Emoji } from 'emoji-picker-react';
import './styles.css';
import Icon from 'react-native-easy-icon';
import {
  CreateChannelRequest,
  dispatch,
  getUserData,
  getWorkspace,
  updateCurrentChannel,
  useAppSelector,
  useCreateChannelMutation,
  useLazyGetFoldersQuery,
} from '@zonofi/seller-rtk-store';
import { ChannelNameInput } from '../channel-name-input/channel-name-input';
import { MoveToFolder } from '../move-to-folder/move-to-folder';

export interface ICreateChannelModalProps {
  createModalOpen: boolean;
  setCreateModalOpen: (val: boolean) => void;
  addChannelMembersModalOpen: (val: boolean) => void;
  selectedFolderIdForCreateChannel: string;
}

export const CreateChannelModal = (props: ICreateChannelModalProps) => {
  const { theme } = React.useContext(ThemeContext);
  const [channelName, setChannelName] = React.useState('');
  const [createClicked, setCreateClicked] = React.useState(false);
  const [selectedFolder, setSelectedFolder] = React.useState('');

  const [getFolders, foldersListResponse] = useLazyGetFoldersQuery();

  const [createChannel, createChannelResponse] = useCreateChannelMutation();
  const inviteId = useAppSelector(getUserData).inviteId;
  const workspaceId = useAppSelector(getWorkspace).id;

  const validationError = !channelName && createClicked;

  React.useEffect(() => {
    if (createChannelResponse.isSuccess) {
      props.addChannelMembersModalOpen(true);
      props.setCreateModalOpen(false);
      dispatch(updateCurrentChannel(createChannelResponse?.data));
    }
  }, [createChannelResponse]);

  React.useEffect(() => {
    if (props.selectedFolderIdForCreateChannel) {
      setSelectedFolder(props.selectedFolderIdForCreateChannel);
    }
  }, [props.selectedFolderIdForCreateChannel]);

  React.useEffect(() => {
    const payload = { inviteId, workspaceId };
    getFolders(payload);
  }, []);

  const handleCreateChannel = () => {
    const payload: CreateChannelRequest = {
      workspaceId: workspaceId,
      inviteId: inviteId ? inviteId : '',
      channelName: channelName,
      folderId: selectedFolder,
    };
    createChannel(payload);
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
        !channelName && setCreateClicked(true);
        channelName && handleCreateChannel();
      }}
    >
      {channelName ? (
        <GradientButton width="360px" height="56px" text="Create" />
      ) : (
        <PlainButton
          color="#DFE0E0"
          textColor="#808285"
          width="360px"
          height="56px"
          text="Create"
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
          className="createChannelModalEmojiPicker"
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
          Add Channel
        </div>
        <div style={{ ...theme.fontConfig.semiBold, color: '#808285' }}>
          <Icon type="material-community" name="broadcast" size={16} /> Updates
          / <Icon type="material-community" name="airplane" size={16} />{' '}
          Divisions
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
        />
        {/* {emojiInput()} */}
        <MoveToFolder
          folderListData={[...foldersListResponse.data]}
          selectedFolder={selectedFolder}
          setSelectedFolder={setSelectedFolder}
        />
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
      // aria-labelledby="modal-modal-title"
      // aria-describedby="modal-modal-description"
    >
      <ModalContainer></ModalContainer>
    </Modal>
  );
};
