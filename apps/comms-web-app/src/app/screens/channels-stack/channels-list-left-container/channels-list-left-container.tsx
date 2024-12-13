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

  const CreateButton = () => {
    const buttonProperties = {
      // background: '#E0F1FF',
      borderWidth: 1,
      borderStyle: 'solid',
      borderColor: theme.secondary,
      boxShadow: '0px 3px 12px #0000001F',
      borderRadius: '74px',
      opacity: 1,
      width: 97,
      height: 36,
      ...theme.fontConfig.semiBold,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    };

    const popupItemContent = [
      {
        name: 'Folder',
        icon: <COMMS_SVGS.Folder />,
        onClick: () => setCreateFolderModalOpen(true),
      },
      {
        name: 'Sub-folder',
        icon: <COMMS_SVGS.SubFolder />,
        onClick: () => setCreateSubFolderModalOpen(true),
      },
      {
        name: 'Channel',
        icon: <COMMS_SVGS.Channel />,
        onClick: () => setCreateChannelModalOpen(true),
      },
      {
        name: 'New Channel',
        icon: <COMMS_SVGS.Channel />,
        onClick: () => setCreateRoutesChannelDrawerOpen(true),
      },
    ];

    return (
      <div
        onClick={(e) => {
          setCreateModalOpen(true);
        }}
        style={{
          zIndex: 999,
          position: 'absolute',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          flexDirection: 'row',
          marginRight: 16,
          marginBottom: 16,
          cursor: 'pointer',
          bottom: '10px',
          right: '10px',
        }}
      >
        <Popup
          trigger={(open) => (
            <Button style={buttonProperties} variant="outlined">
              {' '}
              <Icon
                type="antdesign"
                style={{ marginRight: 8 }}
                name="pluscircle"
                color={theme.secondary}
                size={16}
              />
              <div
                style={{
                  ...theme.fontConfig.regular,
                  color: theme.secondary,
                  marginBottom: 1,
                }}
                className="comms-font-size-regular"
              >
                Create
              </div>
            </Button>
            // <div style={buttonProperties}>

            // </div>
          )}
          position="top right"
          closeOnDocumentClick
          overlayStyle={{ boxShadow: '2px 2px 8px rgba(0, 0, 0, 0.5)' }}
          arrow={false}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              backgroundColor: 'white',
              borderRadius: 4,
              // padding: 4 ,
              boxShadow: '2px 2px 8px rgba(0, 0, 0, 0.5)',
              width: 180,
            }}
          >
            {popupItemContent.map(({ name, icon, onClick }, index) => (
              <CreatePopupItem
                key={index}
                name={name}
                icon={icon}
                onClick={onClick}
              />
            ))}
          </div>
        </Popup>
      </div>
    );
  };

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
      {isUserPermittedToCreateChannel &&
        ['principal', 'cfa'].includes(loggedInUserType) && <CreateButton />}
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
      {createRoutesChannelDrawerOpen && (
        <CreateRoutesChannel
          createDrawerOpen={createRoutesChannelDrawerOpen}
          setCreateDrawerOpen={setCreateRoutesChannelDrawerOpen}
        />
      )}
    </div>
  );
};
