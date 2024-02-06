import { Drawer } from '@mui/material';
import {
  ChannelDetailsTabs,
  CustomSvg,
  SHARED_SVGS,
  ThemeContext,
} from '@zonofi/shared';
import * as React from 'react';
import ChannelNameAndDetails from '../channel-name-and-details/channel-name-and-details';
import ChannelMemberDetails from '../channel-member-details/channel-member-details';
import {
  ChannelCustomer,
  ChannelMemberRole,
  ChannelTeamMember,
  getAllFolders,
  getCurrentChannel,
  getCurrentThread,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
  useLazyGetChannelDetailsQuery,
} from '@zonofi/seller-rtk-store';
import WarningModal from '../warning-modal/warning-modal';
import { ChannelMediaView } from '../channel-media-view/channel-media-view';
import { Emoji } from 'emoji-picker-react';
import {
  channelActions,
  getChannelActions,
  getChannelPath,
} from '@zonofi/comms-helpers';

export interface IChannelDetailDrawerProps {
  open: boolean;
  onClose: () => void;
  selectedTab: ChannelDetailsTabs;
  setSelectedTab: (val: ChannelDetailsTabs) => void;
  onOpenAddChannelMembers: (val: string) => void;
  isThread?: boolean;
}

interface WarningModalState {
  open: boolean;
  state: channelActions;
}

interface ChannelCommon {
  id: string;
  name: string;
  type: string;
  customers?: ChannelCustomer[];
  teamMembers?: ChannelTeamMember[];
  role?: ChannelMemberRole;
  icon?: string;
  path?: string;
}

export const ChannelDetailsDrawer = (props: IChannelDetailDrawerProps) => {
  const {
    onClose,
    open,
    selectedTab,
    setSelectedTab,
    isThread = false,
  } = props;
  const { theme } = React.useContext(ThemeContext);
  const [warningModal, setWarningModal] = React.useState<WarningModalState>({
    open: false,
    state: 'delete',
  });
  const [getChannelDetails, channelDetails] = useLazyGetChannelDetailsQuery();
  const channel = useAppSelector(getCurrentChannel);
  const thread = useAppSelector(getCurrentThread);
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const sellerWorkspaceId =
    selectedPrincipal.principalWorkspaceId || workspaceId;
  const folderList = useAppSelector(getAllFolders);

  const currentChannel: ChannelCommon = React.useMemo(() => {
    if (isThread) {
      return {
        id: thread?.id,
        name: thread?.title || '',
        type: thread?.type || 'TH',
        customers: channelDetails?.data?.customers,
        teamMembers: channelDetails?.data?.teamMembers,
      };
    } else {
      return {
        id: channel?.id,
        name: channel?.channelName,
        role: channel?.role,
        type: channel?.type,
        icon: channel?.emojiId,
        path: getChannelPath(folderList, channel?.folderId || '').join(' / '),
        customers: channelDetails?.data?.customers,
        teamMembers: channelDetails?.data?.teamMembers,
      };
    }
  }, [channel, isThread, thread, folderList, channelDetails]);

  const requiredActions = React.useMemo(() => {
    const actions = [];
    actions.push('leave');
    if (currentChannel?.role === 'ADMIN') {
      actions.push('delete');
    }
    return actions;
  }, [currentChannel]);

  const onActionSuccess = () => {
    setWarningModal((prev) => ({ ...prev, open: false }));
    props.onClose();
  };

  const channelActions = getChannelActions(
    requiredActions,
    { id: currentChannel?.id, name: currentChannel?.name },
    onActionSuccess
  );

  React.useEffect(() => {
    if (open) {
      getChannelDetails({
        workspaceId: workspaceId,
        channelId: currentChannel?.id,
        sellerWorkspaceId:
          sellerWorkspaceId === '' ? workspaceId : sellerWorkspaceId,
      });
    }
  }, [currentChannel?.id, open]);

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
          {currentChannel?.icon && (
            <Emoji unified={currentChannel?.icon} size={18} />
          )}{' '}
          {currentChannel?.name}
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
          {currentChannel?.path}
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
        {Object.entries(channelActions).length > 0 && (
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
        {Object.entries(channelActions).map(([key, { title, icon }]) => (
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
            onClick={() =>
              setWarningModal({ open: true, state: key as channelActions })
            }
          >
            {title}
            {icon}
          </div>
        ))}
      </div>
    );
  };

  const contentMap: Record<
    ChannelDetailsTabs,
    { title: string; component: JSX.Element }
  > = {
    [ChannelDetailsTabs.ABOUT]: {
      title: 'About',
      component: (
        <ChannelNameAndDetails
          currentChannelName={currentChannel.name}
          disableInput={true}
        />
      ),
    },
    [ChannelDetailsTabs.MEDIA]: {
      title: 'Media, Links & Docs',
      component: <ChannelMediaView channelId={currentChannel?.id} />,
    },
    [ChannelDetailsTabs.MEMBERS]: {
      title: 'Members',
      component: (
        <ChannelMemberDetails
          onOpenAddChannelMembers={props.onOpenAddChannelMembers}
          channelData={currentChannel}
        />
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
        heading={channelActions?.[warningModal.state]?.title || ''}
        content={channelActions?.[warningModal.state]?.actionMessage}
        cancelButton={{
          text: 'Cancel',
          onPress: () => {
            setWarningModal((prev) => ({ ...prev, open: false }));
          },
        }}
        primaryButton={{
          text: channelActions?.[warningModal.state]?.title || '',
          onPress: channelActions?.[warningModal.state]?.actionButton,
        }}
        primaryButtonColors={['#C93532', '#C93532']}
      />
    </Drawer>
  );
};
