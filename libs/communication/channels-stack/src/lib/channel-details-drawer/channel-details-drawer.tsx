import { Drawer } from '@mui/material';
import {
  ChannelDetailsTabs,
  CustomSvg,
  SHARED_SVGS,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import * as React from 'react';
import ChannelNameAndDetails from '../channel-name-and-details/channel-name-and-details';
import ChannelMemberDetails from '../channel-member-details/channel-member-details';
import {
  LeaveChannelRequest,
  getAllFolders,
  getCurrentChannel,
  getSelectedPrincipalAccount,
  getUserData,
  getWorkspaceId,
  useAppSelector,
  useDeleteChannelV2Mutation,
  useLazyGetChannelDetailsQuery,
  useLeaveChannelMutation,
} from '@zonofi/seller-rtk-store';
import WarningModal from '../warning-modal/warning-modal';
import { ChannelMediaView } from '../channel-media-view/channel-media-view';
import { Emoji } from 'emoji-picker-react';
import Icon from 'react-native-easy-icon';
import { getChannelPath } from '@zonofi/comms-helpers';
import {
  useGetIsUserPermitted,
  useGetLoggedInUserType,
} from '@zonofi/seller-utilities';

export interface IChannelDetailDrawerProps {
  open: boolean;
  onClose: () => void;
  selectedTab: ChannelDetailsTabs;
  setSelectedTab: (val: ChannelDetailsTabs) => void;
  onOpenAddChannelMembers: (val: string) => void;
}

export const ChannelDetailsDrawer = (props: IChannelDetailDrawerProps) => {
  const { onClose, open, selectedTab, setSelectedTab } = props;
  const { theme } = React.useContext(ThemeContext);
  const [warningModal, setWarningModal] = React.useState<{
    open: boolean;
    state: string;
  }>({ open: false, state: 'delete' });
  const [getChannelDetails] = useLazyGetChannelDetailsQuery();
  const channel = useAppSelector(getCurrentChannel);
  const workspaceId = useAppSelector(getWorkspaceId);
  const inviteId = useAppSelector(getUserData).inviteId;
  const [deleteChannnel, deleteChannelResponse] = useDeleteChannelV2Mutation();
  const [leaveChannel, leaveResponse] = useLeaveChannelMutation();
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
 const sellerWorkspaceId =
   selectedPrincipal.principalWorkspaceId || workspaceId;
  const loggedInUser = useGetLoggedInUserType();
  const folderList = useAppSelector(getAllFolders);

  React.useEffect(() => {
    if (open) {
      getChannelDetails({
        workspaceId: workspaceId,
        channelId: channel?.id,
        sellerWorkspaceId:
          sellerWorkspaceId === '' ? workspaceId : sellerWorkspaceId,
      });
    }
  }, [channel?.id, open]);

  React.useEffect(() => {
    if (deleteChannelResponse.isSuccess) {
      setWarningModal((prev) => ({ ...prev, open: false }));
      props.onClose();
    }
  }, [deleteChannelResponse]);

  React.useEffect(() => {
    if (leaveResponse.isSuccess) {
      setWarningModal((prev) => ({ ...prev, open: false }));
      props.onClose();
    }
  }, [leaveResponse]);

  const isUserPermittedToCreateChannel = useGetIsUserPermitted([
    'channel_write',
  ]);

  const DrawerLeft = () => {
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          flexDirection: 'column',
          justifyContent: 'start',
          marginLeft: 12,
          marginRight: 12,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            ...theme.fontConfig.bold,
            fontSize: 16,
            paddingLeft: 12,
            paddingRight: 12,
          }}
        >
          <Emoji unified={channel?.emojiId} size={18} />
          {channel?.channelName}
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-start',
            ...theme.fontConfig.regular,
            fontSize: 12,
            color: '#808285',
            paddingLeft: 12,
            paddingRight: 12,
          }}
        >
          {getChannelPath(folderList, channel?.folderId || '').join(' / ')}
        </div>
        <div style={{ marginTop: 16, marginBottom: 16, width: '100%' }}>
          {Object.entries(contentMap).map(([key, { title }]) => (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                ...theme.fontConfig.semiBold,
                fontSize: 14,
                color: selectedTab === key ? 'black' : '#808285',
                backgroundColor:
                  selectedTab === key ? '#E0F2FF' : 'transparent',
                borderRadius: 4,
                cursor: 'pointer',
                padding: 12,
              }}
              onClick={() => setSelectedTab(key as ChannelDetailsTabs)}
            >
              {title}
            </div>
          ))}
        </div>
        {Object.entries(actionsMap)
          .slice(channel?.type === 'customer' ? 1 : 0)
          .filter(([key, { title, icon }]) => {
            if (!isUserPermittedToCreateChannel && key === 'delete')
              return false;
            return true;
          }).length > 0 && (
          <div
            style={{
              marginTop: 8,
              marginBottom: 8,
              background: '#BFC0C2',
              marginLeft: 0,
              marginRight: 0,
              width: '100%',
              height: 1,
            }}
          />
        )}
        {Object.entries(actionsMap)
          .slice(channel?.type === 'customer' ? 1 : 0)
          .filter(([key, { title, icon }]) => {
            if (!isUserPermittedToCreateChannel && key === 'delete')
              return false;
            return true;
          })
          .map(([key, { title, icon }]) => (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                ...theme.fontConfig.semiBold,
                fontSize: 14,
                color: '#808285',
                cursor: 'pointer',
                padding: 12,
                justifyContent: 'space-between',
                width: '90%',
              }}
              onClick={() => setWarningModal({ open: true, state: key })}
            >
              {title}
              {icon}
            </div>
          ))}
      </div>
    );
  };

  const contentMap: {
    [tab in ChannelDetailsTabs]: { title: string; component: JSX.Element };
  } = {
    [ChannelDetailsTabs.ABOUT]: {
      title: 'About',
      component: (
        <ChannelNameAndDetails
          currentChannelName={channel?.channelName}
          disableInput={true}
        />
      ),
    },
    [ChannelDetailsTabs.MEDIA]: {
      title: 'Media, Links & Docs',
      component: <ChannelMediaView />,
    },
    [ChannelDetailsTabs.MEMBERS]: {
      title: 'Members',
      component: (
        <ChannelMemberDetails
          onOpenAddChannelMembers={props.onOpenAddChannelMembers}
          channelData={channel}
        />
      ),
    },
  };

  const actionsMap: {
    [key: string]: {
      title: string;
      icon: JSX.Element;
      onModalButton: () => void;
      modalContent: JSX.Element;
    };
  } = {
    leave: {
      title: 'Leave Channel',
      icon: (
        <Icon type="material" name="exit-to-app" color="#808285" size={20} />
      ),
      onModalButton: () => {
        let payload: LeaveChannelRequest = {
          workspaceId,
          channelId: channel.id,
          inviteId: inviteId || '',
          sellerWorkspaceId,
        };
        if (loggedInUser === 'distributor') {
          payload = {
            ...payload,
            principalWorkspaceId: selectedPrincipal?.principalWorkspaceId,
            sellerWorkspaceId: sellerWorkspaceId,

            inviteId: selectedPrincipal?.inviteId || '',
          };
        }
        leaveChannel(payload);
      },
      modalContent: (
        <span
          style={{
            ...theme.fontConfig.regular,
            fontSize: 16,
            color: colors.gray.primary,
            paddingTop: 12,
          }}
        >
          Are you sure, you want to leave{' '}
          <span style={{ color: '#1D1D22', ...theme.fontConfig.semiBold }}>
            {channel?.channelName}
          </span>{' '}
          channel?
          <br />
          This action cannot be undone.
        </span>
      ),
    },
    delete: {
      title: 'Delete Channel',
      icon: <img src={SHARED_SVGS.DeleteIcon} alt="" height={20} />,
      onModalButton: () => {
        inviteId &&
          deleteChannnel({
            workspaceId,
            channelId: channel.id,
            inviteId,
            sellerWorkspaceId:
              sellerWorkspaceId === '' ? workspaceId : sellerWorkspaceId,
          });
      },
      modalContent: (
        <span
          style={{
            ...theme.fontConfig.regular,
            fontSize: 16,
            color: colors.gray.primary,
            paddingTop: 12,
          }}
        >
          Are you sure, you want to delete{' '}
          <span style={{ color: '#1D1D22', ...theme.fontConfig.semiBold }}>
            {channel?.channelName}
          </span>{' '}
          channel?
          <br />
          This action cannot be undone.
        </span>
      ),
    },
  };

  return (
    <Drawer anchor={'right'} open={open} onClose={() => onClose()}>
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
            }}
          >
            <DrawerLeft />
          </div>
        </div>
        <div
          style={{
            background: '#FFFFFF',
            flex: 0.67,
            padding: 40,
          }}
        >
          {contentMap[selectedTab].component}
          <div
            onClick={onClose}
            style={{
              position: 'absolute',
              top: 40,
              right: 40,
              cursor: 'pointer',
            }}
          >
            <CustomSvg
              svg={SHARED_SVGS.CloseIcon}
              colors={{ fill: theme.closeIcon }}
            />
          </div>
        </div>
      </div>
      <WarningModal
        open={warningModal.open}
        onClose={() => {
          setWarningModal((prev) => ({ ...prev, open: false }));
        }}
        heading={actionsMap[warningModal.state].title}
        content={actionsMap[warningModal.state].modalContent}
        cancelButton={{
          text: 'Cancel',
          onPress: () => {
            setWarningModal((prev) => ({ ...prev, open: false }));
          },
        }}
        primaryButton={{
          text: actionsMap[warningModal.state].title,
          onPress: actionsMap[warningModal.state].onModalButton,
        }}
        primaryButtonColors={['#C93532', '#C93532']}
      />
    </Drawer>
  );
};
