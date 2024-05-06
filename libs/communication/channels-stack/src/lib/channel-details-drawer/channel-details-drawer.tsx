import { Drawer } from '@mui/material';
import {
  ChannelDetailsTabs,
  CustomSvg,
  SHARED_SVGS,
  ThemeContext,
  titleTruncate,
  ChannelTypeEnum,
} from '@zonofi/shared';
import * as React from 'react';
import ChannelNameAndDetails from '../channel-name-and-details/channel-name-and-details';
import ChannelMemberDetails from '../channel-member-details/channel-member-details';
import {
  getAllFolders,
  getCurrentChannel,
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
import { Hoverable } from 'react-native-web-hover';

export interface IChannelDetailDrawerProps {
  open: boolean;
  onClose: () => void;
  onOpenAddChannelMembers: (val: string) => void;
  isThread?: boolean;
}

interface WarningModalState {
  open: boolean;
  state: channelActions;
}

export const ChannelDetailsDrawer = (props: IChannelDetailDrawerProps) => {
  const { onClose, open } = props;
  const { theme } = React.useContext(ThemeContext);
  const [warningModal, setWarningModal] = React.useState<WarningModalState>({
    open: false,
    state: 'delete',
  });
  const [getChannelDetails] = useLazyGetChannelDetailsQuery();
  const currentChannel = useAppSelector(getCurrentChannel);
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const sellerWorkspaceId =
    selectedPrincipal.principalWorkspaceId || workspaceId;
  const folderList = useAppSelector(getAllFolders);

  const threadTypes = [
    ChannelTypeEnum.THREAD,
    ChannelTypeEnum.ISSUETHREAD,
    ChannelTypeEnum.CUSTOMERTHREAD,
  ] as string[];

  const [selectedTab, setSelectedTab] = React.useState<ChannelDetailsTabs>(
    ChannelDetailsTabs.ABOUT
  );

  const requiredActions = React.useMemo(() => {
    const actions = [];

    if (!threadTypes.includes(currentChannel?.type)) {
      actions.push('leave');
      if (currentChannel?.role === 'ADMIN') {
        actions.push('delete');
      }
    } else {
      setSelectedTab(ChannelDetailsTabs.MEDIA);
    }
    return actions;
  }, [currentChannel]);

  const onActionSuccess = () => {
    setWarningModal((prev) => ({ ...prev, open: false }));
    props.onClose();
  };

  const channelActions = getChannelActions(
    requiredActions,
    { id: currentChannel?.id, name: currentChannel?.channelName },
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
          padding: 40,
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
          {currentChannel?.emojiId && (
            <Emoji unified={currentChannel?.emojiId} size={18} />
          )}{' '}
          {titleTruncate(currentChannel?.channelName, 20)}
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
          {getChannelPath(folderList, currentChannel?.folderId || '').join(
            ' / '
          )}
        </div>
        <div style={{ marginTop: 16, marginBottom: 16, width: '100%' }}>
          {Object.entries(contentMap)
            .slice(threadTypes.includes(currentChannel?.type) ? 1 : 0)
            .map(([key, { title }]) => (
              <Hoverable>
                {({ hovered }) => {
                  return (
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        ...theme.fontConfig.semiBold,
                        fontSize: 14,
                        color: selectedTab === key ? 'black' : '#808285',
                        backgroundColor:
                          selectedTab === key || hovered
                            ? '#E0F2FF'
                            : 'transparent',
                        borderRadius: 4,
                        cursor: 'pointer',
                        padding: 12,
                      }}
                      onClick={() => setSelectedTab(key as ChannelDetailsTabs)}
                    >
                      {title}
                    </div>
                  );
                }}
              </Hoverable>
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
      component: <ChannelNameAndDetails disableInput={true} />,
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
        />
      ),
    },
  };

  return (
    <Drawer
      anchor={'right'}
      open={open}
      onClose={() => onClose()}
      PaperProps={{
        sx: { width: '75%', overflowX: 'hidden', zIndex: 999999 },
      }}
    >
      <div
        style={{
          height: '100vh',
          background: '#FFFFFF',
          display: 'flex',
          flexDirection: 'row',
        }}
      >
        <DrawerLeft />
        <div
          style={{
            flex: 1,
            padding: 40,
          }}
        >
          {contentMap[selectedTab].component}
        </div>
      </div>
      <div
        onClick={onClose}
        style={{
          position: 'absolute',
          top: 20,
          right: 20,
          cursor: 'pointer',
        }}
      >
        <CustomSvg
          svg={SHARED_SVGS.CloseIcon}
          colors={{ fill: theme.closeIcon }}
        />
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
