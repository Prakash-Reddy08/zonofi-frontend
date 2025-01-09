import React, { useEffect } from 'react';
import './channel-details-drawer-v2.scss';
import {
  dispatch,
  getActionToastData,
  getCurrentChannel,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  updateActionToastDataVisibility,
  useAppSelector,
  useLazyGetChannelDetailsQuery,
} from '@zonofi/seller-rtk-store';
import { DrawerWrapper } from '@zonofi/commerce-common';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import { colors } from '@zonofi/shared';
import { MultiToast } from '@zonofi/seller-design-system';
import { ChannelDetailsTabNavigator } from './components/channel-details-tab-navigator';
import { useTabNavigation } from '../channel-route/hooks/useTabNavigation';
import { IChannelDetails } from '../channel-route/views/tab-navigation';
import { ChannelMembersView } from './views/channel-members-view';
import { AboutChannelView } from './views/about-channel-view';
import { ChannelMediaView } from './views/channel-media-view';
import { AddNewMembersDrawer } from '../channel-route/views/members/components/add-new-members-drawer';
import { useSearchParams } from 'react-router-dom';

export type ScreenType = 'channel' | 'thread-issues';
interface IChannelDetailsDrawerV2Props {
  openChannelDetails: boolean;
  setOpenChannelDetails: React.Dispatch<React.SetStateAction<boolean>>;
  screen: ScreenType;
}

const tabs = [
  { tabName: 'Members' },
  { tabName: 'Files' },
  { tabName: 'About' },
];

export const ChannelDetailsDrawerV2: React.FC<IChannelDetailsDrawerV2Props> = ({
  openChannelDetails,
  setOpenChannelDetails,
  screen,
}) => {
  const [params] = useSearchParams();
  const channelId = params.get('channelId');
  const workspaceId = useAppSelector(getWorkspaceId);

  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const sellerWorkspaceId = selectedPrincipal.workspaceId;

  const onCloseActionDrawer = () => {
    setOpenChannelDetails(false);
  };
  const [getChannelDetailsAPI, getChannelDetailsAPIResponse] =
    useLazyGetChannelDetailsQuery();
  const currentChannel = useAppSelector(getCurrentChannel);

  const [tab, setTab] = React.useState(0);
  const actionToastData = useAppSelector(getActionToastData);
  const [channelDetails, setChannelDetails] = React.useState<IChannelDetails>({
    id: '',
    name: '',
    folder: {
      label: '',
      value: '',
      level: 0,
    },
    description: '',
    emojiId: '',
  });
  useEffect(() => {
    if (!currentChannel || channelId) return;
    setChannelDetails((prev) => {
      return {
        ...prev,
        id: currentChannel.id,
        name: currentChannel.channelName,
        emojiId: currentChannel.emojiId,
        folder: {
          ...prev.folder,
          value: currentChannel.folderId || '',
        },
        transactionType: currentChannel.transactionType,
      };
    });
  }, [channelId, currentChannel]);
  useEffect(() => {
    if (channelId) {
      getChannelDetailsAPI({
        channelId,
        sellerWorkspaceId:
          sellerWorkspaceId === '' ? workspaceId : sellerWorkspaceId,
        workspaceId,
      });
    }
  }, [channelId, getChannelDetailsAPI, sellerWorkspaceId, workspaceId]);

  useEffect(() => {
    if (getChannelDetailsAPIResponse.isSuccess) {
      setChannelDetails((prev) => ({
        ...prev,
        id: getChannelDetailsAPIResponse.data.id,
        name: getChannelDetailsAPIResponse.data.channelName,
        emojiId: getChannelDetailsAPIResponse.data.emojiId,
        folder: {
          ...prev.folder,
          value: getChannelDetailsAPIResponse.data.folderId || '',
        },
        transactionType: getChannelDetailsAPIResponse.data.transactionType,
      }));
    }
  }, [getChannelDetailsAPIResponse]);
  const {
    footerLabel,
    handleFooterBtnClick,
    selectedCustomerIds,
    setSelectedCustomerIds,
    selectedMemberIds,
    setSelectedMemberIds,
    refreshChannelData,
    setRefreshChannelData,
    addMembersResponse,
    clearSelectedMembers,
  } = useTabNavigation({
    channelDetails,
    setChannelDetails,
    setTab,
    tab,
    onCloseActionDrawer,
    folderId: '',
    tabs,
  });
  const [addMembersModalDetails, setAddMembersModalDetails] = React.useState<{
    isOpen: boolean;
    membersType: 'customers' | 'teamMembers' | undefined;
  }>({
    isOpen: false,
    membersType: 'customers',
  });
  return (
    <>
      <DrawerWrapper
        open={openChannelDetails}
        onClose={() => setOpenChannelDetails(false)}
        width={'70%'}
      >
        <div className="channel-details-drawer">
          <div className="channel-details-drawer-header">
            <div className="channel-details-drawer-header-text ">
              <div className="channel-details-drawer-header-text-main">
                <span className="primary-font-semibold">
                  {currentChannel?.channelName || ''}
                </span>{' '}
                <span className="primary-font-regular">
                  {screen === 'channel' && 'channel details'}
                </span>
              </div>
            </div>
            <COMMS_SVGS.CloseCross
              height={16}
              width={16}
              color={colors.black.color}
              onClick={() => setOpenChannelDetails(false)}
              style={{ cursor: 'pointer' }}
            />
          </div>
          <ChannelDetailsTabNavigator
            onFooterPrimaryBtnClick={() => {}}
            selectedTab={tab}
            setSelectedTab={setTab}
            tabs={tabs}
          >
            {tabs[tab].tabName === 'Members' && currentChannel?.id && (
              <ChannelMembersView
                channelId={currentChannel.id}
                clearSelectedMembers={clearSelectedMembers}
                footerLabel={footerLabel || ''}
                handleFooterBtnClick={handleFooterBtnClick}
                isLoading={addMembersResponse.isLoading}
                refreshChannelData={refreshChannelData}
                selectedCustomerIds={selectedCustomerIds}
                selectedMemberIds={selectedMemberIds}
                setRefreshChannelData={setRefreshChannelData}
                setSelectedCustomerIds={setSelectedCustomerIds}
                setSelectedMemberIds={setSelectedMemberIds}
                setAddMembersModalDetails={setAddMembersModalDetails}
              />
            )}
            {tabs[tab].tabName === 'About' && (
              <AboutChannelView
                showEditView={false}
                channelDetails={channelDetails}
                setChannelDetails={setChannelDetails}
                currentChannelFolderId={currentChannel?.folderId || ''}
                screen={screen}
              />
            )}
            {tabs[tab].tabName === 'Files' && (
              <ChannelMediaView channelId={channelDetails.id} />
            )}
          </ChannelDetailsTabNavigator>
        </div>
        {actionToastData.visibility && (
          <MultiToast
            toastsInfoList={[
              {
                open: actionToastData.visibility,
                onClose: () => dispatch(updateActionToastDataVisibility(false)),
                toastType: actionToastData.type,
                title: actionToastData.title,
                description: actionToastData.description,
                showButton: false,
              },
            ]}
          />
        )}
      </DrawerWrapper>
      {addMembersModalDetails.isOpen && addMembersModalDetails.membersType && (
        <AddNewMembersDrawer
          channelDetails={channelDetails}
          memberType={addMembersModalDetails.membersType}
          onCloseActionDrawer={() =>
            setAddMembersModalDetails({ isOpen: false, membersType: undefined })
          }
          isOpen={addMembersModalDetails.isOpen}
          refreshChannelData={refreshChannelData}
        />
      )}
    </>
  );
};
