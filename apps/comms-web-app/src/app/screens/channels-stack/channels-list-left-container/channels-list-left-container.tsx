import * as React from 'react';
import {
  ChannelsSidePanelHeader,
  ChannelsSidePanelList,
  ChannelsSidePanelSearch,
  CreateChannelModal,
  CreateFolderModal,
  CreateRoutesChannel,
} from '@zonofi/comms-channels-stack';
import { ThemeContext, globalStyles } from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import Popup from 'reactjs-popup';
import './styles.scss';
import { useGetIsUserPermitted } from '@zonofi/seller-utilities';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import { Button } from '@mui/material';
import { useGetLoggedInUserType } from '@zonofi/seller-rtk-store';

export interface IChannelsListLeftContainerProps {
  addChannelMembersModalOpen: (val: boolean) => void;
  openDetailsDrawer: () => void;
  onSyncWhatsAppGroups: () => void;
}

export const ChannelsListLeftContainer = (
  props: IChannelsListLeftContainerProps
) => {
  const { theme } = React.useContext(ThemeContext);
  const [createModalOpen, setCreateModalOpen] = React.useState(false);
  const [createChannelModalOpen, setCreateChannelModalOpen] =
    React.useState(false);
  const [createRoutesChannelDrawerOpen, setCreateRoutesChannelDrawerOpen] =
    React.useState(false);
  const isUserPermittedToCreateChannel = useGetIsUserPermitted([
    'channel_write',
  ]);
  const [createFolderModalOpen, setCreateFolderModalOpen] =
    React.useState(false);
  const [createSubFolderModalOpen, setCreateSubFolderModalOpen] =
    React.useState(false);
  const loggedInUserType = useGetLoggedInUserType();
  const [
    selectedFolderIdForCreateChannel,
    setSelectedFolderIdForCreateChannel,
  ] = React.useState('');

  const CreatePopupItem: React.FC<{
    name: string;
    icon: JSX.Element;
    onClick: () => void;
  }> = ({ name, icon, onClick }) => (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',
        padding: 12,
        cursor: 'pointer',
      }}
      onClick={onClick}
      className="createPopupItem"
    >
      <div style={{ marginRight: 8 }}> {icon}</div>
      <div
        style={{
          ...theme.fontConfig.regular,
          fontSize: 14,
          alignSelf: 'center',
          color: 'black',
        }}
      >
        {' '}
        {name}{' '}
      </div>
    </div>
  );

  return (
    <div
      style={{
        ...globalStyles.displayFlex,
        ...globalStyles.flexColumn,
        ...globalStyles.posRelative,
      }}
      className="comms-channels-list-container"
    >
      <ChannelsSidePanelHeader />
      <ChannelsSidePanelSearch />
      <ChannelsSidePanelList
        setSelectedFolderIdForCreateChannel={
          setSelectedFolderIdForCreateChannel
        }
        setCreateChannelModalOpen={setCreateChannelModalOpen}
        openDetailsDrawer={props.openDetailsDrawer}
        setCreateSubFolderModalOpen={setCreateSubFolderModalOpen}
        addChannelMembersModalOpen={props.addChannelMembersModalOpen}
        onSyncWhatsAppGroups={props.onSyncWhatsAppGroups}
      />
      {createFolderModalOpen && (
        <CreateFolderModal
          createModalOpen={createFolderModalOpen}
          setCreateModalOpen={setCreateFolderModalOpen}
        />
      )}
      {createSubFolderModalOpen && (
        <CreateFolderModal
          isSubFolder={createSubFolderModalOpen}
          createModalOpen={createSubFolderModalOpen}
          setCreateModalOpen={setCreateSubFolderModalOpen}
          selectedFolderIdForCreateSubFolder={selectedFolderIdForCreateChannel}
        />
      )}

      {createChannelModalOpen && (
        <CreateChannelModal
          createModalOpen={createChannelModalOpen}
          setCreateModalOpen={setCreateChannelModalOpen}
          addChannelMembersModalOpen={props.addChannelMembersModalOpen}
          selectedFolderIdForCreateChannel={selectedFolderIdForCreateChannel}
        />
      )}
    </div>
  );
};
