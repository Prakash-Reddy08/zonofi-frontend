import { Drawer } from '@mui/material';
import { ThemeContext } from '@zonofi/shared';
import * as React from 'react';
import ChannelNameAndDetails from '../channel-name-and-details/channel-name-and-details';
import ChannelMemberDetails from '../channel-member-details/channel-member-details';
import {
  dispatch,
  getChannelDetailsMapData,
  getCurrentChannel,
  getCurrentChannelId,
  getUserData,
  getWorkspace,
  getWorkspaceId,
  updateChanelDetailsMapData,
  updateCurrentChannel,
  useAppSelector,
  useDeleteChannelV2Mutation,
  useLazyGetChannelDetailsQuery,
} from '@zonofi/seller-rtk-store';
import WarningModal from '../warning-modal/warning-modal';

export interface IChannelDetailDrawerProps {
  open: boolean;
  onClose: () => void;
  selectedTab: 'about' | 'members';
  setSelectedTab: (val: 'about' | 'members') => void;
}
export const ChannelDetailsDrawer = (props: IChannelDetailDrawerProps) => {
  const { theme } = React.useContext(ThemeContext);
  const [warningModalOpen, setWarningModalOpen] = React.useState(false);

  const [getChannelDetails, getChannelDetailsResponse] =
    useLazyGetChannelDetailsQuery();
  const currentChannelId = useAppSelector(getCurrentChannelId);
  const currentChannelName = useAppSelector(getCurrentChannel)?.channelName;

  const workspaceId = useAppSelector(getWorkspace).id;
  const inviteId = useAppSelector(getUserData).inviteId;
  const [deleteChannnel, deleteChannelResponse] = useDeleteChannelV2Mutation();
  const channelDetailsMapData = useAppSelector(getChannelDetailsMapData);
  const currentChannelDetailsData = channelDetailsMapData[currentChannelId];

  React.useEffect(() => {
    console.log(channelDetailsMapData);
    console.log(channelDetailsMapData);
    if (currentChannelId) {
      if (!channelDetailsMapData[currentChannelId]) {
        getChannelDetails({
          workspaceId: workspaceId,
          channelId: currentChannelId,
        });
      }
    }
  }, [currentChannelId]);

  React.useEffect(() => {
    if (getChannelDetailsResponse.isSuccess) {
      const currentMap = channelDetailsMapData;
      dispatch(
        updateChanelDetailsMapData({
          ...currentMap,
          [currentChannelId]: getChannelDetailsResponse.data,
        })
      );
    }
  }, [getChannelDetailsResponse]);

  React.useEffect(() => {
    if (deleteChannelResponse.isSuccess) {
      dispatch(updateCurrentChannel(null));
      setWarningModalOpen(false);
      props.onClose();
    }
  }, [deleteChannelResponse]);
  const channelDetailsDrawerLeftHeader = () => {
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          flexDirection: 'column',
          justifyContent: 'start',
          width: '100%',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',

            ...theme.fontConfig.bold,
            fontSize: 16,
          }}
        >
          {currentChannelName}
        </div>{' '}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-start',
            ...theme.fontConfig.bold,
            fontSize: 12,
            color: '#808285',
          }}
        >
          {' '}
          Updates / Divisions
        </div>{' '}
      </div>
    );
  };

  const channelDetailsDrawerLeftBody = () => {
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          flexDirection: 'column',
          justifyContent: 'start',

          width: '100%',
          marginTop: 16,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            ...theme.fontConfig.semiBold,

            fontSize: 14,
            color: props.selectedTab === 'about' ? 'black' : '#808285',
            backgroundColor:
              props.selectedTab === 'about' ? '#E0F2FF' : 'transparent',
            padding: 12,
            width: '85%',
            borderRadius: 4,
            cursor: 'pointer',
          }}
          onClick={() => props.setSelectedTab('about')}
        >
          {' '}
          About{' '}
        </div>{' '}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-start',
            ...theme.fontConfig.semiBold,
            fontSize: 14,
            color: props.selectedTab === 'members' ? 'black' : '#808285',
            backgroundColor:
              props.selectedTab === 'members' ? '#E0F2FF' : 'transparent',
            padding: 12,
            width: '85%',
            borderRadius: 4,
            cursor: 'pointer',
          }}
          onClick={() => props.setSelectedTab('members')}
        >
          {' '}
          Members
        </div>{' '}
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'flex-start',
            width: '85%',
            height: '100%',
            cursor: 'pointer',
          }}
        >
          <hr
            style={{
              marginTop: 16,
              color: '#DFE0E021',
              marginLeft: 0,
              marginRight: 0,
              width: '100%',
            }}
          ></hr>
        </div>
      </div>
    );
  };

  const deleteChannelButton = () => {
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          flexDirection: 'column',
          justifyContent: 'start',
          width: '100%',
          marginTop: 16,
          paddingLeft: 12,
          cursor: 'pointer',
        }}
        onClick={() => setWarningModalOpen(true)}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-start',
            fontSize: 14,
            color: '#808285',
            ...theme.fontConfig.semiBold,
          }}
        >
          {' '}
          Delete Channel
        </div>{' '}
      </div>
    );
  };

  const warningMessage =
    'Are you sure, you want to delete Skin Care channel? This action cannot be undone.';

  const renderWarningMessage = (
    <div>
      <strong>{warningMessage}</strong>
    </div>
  );

  return (
    <Drawer anchor={'right'} open={props.open} onClose={() => props.onClose()}>
      <div
        style={{
          width: '100vw',
          height: '100vh',
          background: 'transparent',
          display: 'flex',
          flexDirection: 'row',
          overflow: 'clip',
        }}
      >
        <div
          style={{
            background: '#DFE0E021',
            flex: 0.33,
            alignItems: 'flex-start',
            justifyContent: 'end',
            width: '100%',
            height: '100%',
            flexDirection: 'row',
            display: 'flex',
            paddingTop: 42,
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              width: '50%',
              //   background: 'red',
            }}
          >
            {channelDetailsDrawerLeftHeader()}
            {channelDetailsDrawerLeftBody()}
            {deleteChannelButton()}
          </div>
        </div>
        <div style={{ background: '#FFFFFF', flex: 0.67 }}>
          {props.selectedTab === 'about' ? (
            <ChannelNameAndDetails
              currentChannelName={currentChannelName}
              closeDetailsDrawer={() => props.onClose()}
              disableInput={true}
            />
          ) : (
            <ChannelMemberDetails
              closeDetailsDrawer={() => props.onClose()}
              channelData={currentChannelDetailsData}
            />
          )}
        </div>
      </div>
      <WarningModal
        open={warningModalOpen}
        onClose={() => {
          setWarningModalOpen(false);
        }}
        heading="Delete Channel"
        content={
          'Are you sure, you want to delete Skin Care channel? This action cannot be undone.'
        }
        cancelButton={{
          text: 'Cancel',
          onPress: () => {
            setWarningModalOpen(false);
          },
        }}
        primaryButton={{
          text: 'Delete Channel',
          onPress: () => {
            deleteChannnel({
              workspaceId,
              channelId: currentChannelId,
              inviteId,
            });
          },
          backgroundColor: '#C93532',
        }}
      />
    </Drawer>
  );
};
