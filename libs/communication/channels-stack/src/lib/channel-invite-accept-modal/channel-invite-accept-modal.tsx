import { Modal } from '@mui/material';
import { GradientButton, PlainButton, ThemeContext } from '@zonofi/shared';
import * as React from 'react';
import Icon from 'react-native-easy-icon';
import {
  AcceptChannelInviteRequest,
  dispatch,
  getAllFolders,
  getInviteChannelData,
  getSelectedPrincipalAccount,
  getUserData,
  getWorkspace,
  updateInviteChannelData,
  useAcceptChannelInviteMutation,
  useAppSelector,
  useGetChannelNameMutation,
  //   useChannelInviteAcceptMutation,
} from '@zonofi/seller-rtk-store';
import { FolderNameInput } from '../folder-name-input/folder-name-input';
import { MoveToFolder } from '../move-to-folder/move-to-folder';
import { selectedFolderType } from '../channel-side-panel-list/channels-side-panel-list';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';

export interface IChannelInviteAcceptModalProps {
  modalOpen: boolean;
  setModalOpen: (val: boolean) => void;
}

export const ChannelInviteAcceptModal = (
  props: IChannelInviteAcceptModalProps
) => {
  const { theme } = React.useContext(ThemeContext);
  const [folderName, setFolderName] = React.useState('');
  const [createClicked, setCreateClicked] = React.useState(false);
  const loggedInUser = useGetLoggedInUserType();

  const [acceptInvite, acceptInviteResponse] = useAcceptChannelInviteMutation();
  const [getChannelName, getChannelNameResponse] = useGetChannelNameMutation();


  const workspaceId = useAppSelector(getWorkspace).id;
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const userData = useAppSelector(getUserData);

  const inviteId = selectedPrincipal.inviteId ?? userData.inviteId;

  const inviteChannelData = useAppSelector(getInviteChannelData);
  const sellerWorkspaceId =
    selectedPrincipal.principalWorkspaceId || workspaceId;

  React.useEffect(() => {
    if (acceptInviteResponse.isError) {
      if (
        //@ts-ignore
        acceptInviteResponse.error?.status === 422 &&
        //@ts-ignore
        acceptInviteResponse.error?.data?.message ===
          'Customer already a member of the channel'
      ) {
        dispatch(
          updateInviteChannelData({ ...inviteChannelData, modalOpen: false })
        );
        props.setModalOpen(false);
      }
    }
    if (acceptInviteResponse.isSuccess) {
      dispatch(
        updateInviteChannelData({ ...inviteChannelData, modalOpen: false })
      );
      props.setModalOpen(false);
    }
  }, [acceptInviteResponse]);

  React.useEffect(() => {
    getChannelName({
      channelId: inviteChannelData.channelId,
      sellerWorkspaceId: sellerWorkspaceId,
      workspaceId,
      inviteId,
    });
  }, []);
  const handleAccept = () => {
    const { channelId } = inviteChannelData;
    let payload: AcceptChannelInviteRequest = {
      inviteId,
      workspaceId,
      channelId,
      sellerWorkspaceId: sellerWorkspaceId,
    };
    if (loggedInUser === 'distributor') {
      payload = {
        ...payload,
        principalWorkspaceId: selectedPrincipal?.principalWorkspaceId,
        sellerWorkspaceId: sellerWorkspaceId,
      };
    }
    acceptInvite(payload);
  };

  const acceptButton = () => (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
        cursor: 'pointer',
      }}
      onClick={(event) => {
        handleAccept();
      }}
    >
      <GradientButton width="360px" height="56px" text="Accept" />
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
          Accept Channel Invitation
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

  const modalContent = () => (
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
            fontFamily: theme.fontConfig.regular.fontFamily,
            fontSize: 14,
            color: 'black',
          }}
        >
          Congratulations! You're invited to join a{' '}
          {
            //@ts-ignore
            getChannelNameResponse?.data?.channelName
          }{' '}
          channel{' '}
          {loggedInUser === 'distributor' &&
            `as a distributor by ` + `${selectedPrincipal.spaceName}`}
          . Click "Accept" to access the channel. Welcome aboard!
        </div>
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
          height: '30vh',
          padding: 32,
          overflowY: 'scroll',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {modalHeader()}
        {modalContent()}

        {acceptButton()}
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
