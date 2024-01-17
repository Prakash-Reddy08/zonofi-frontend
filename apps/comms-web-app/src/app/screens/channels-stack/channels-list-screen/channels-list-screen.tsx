import {
  ChannelDetailsTabs,
  ListingPageBaseLayout,
  ThemeContext,
  globalStyles,
} from '@zonofi/shared';
import React, { useState } from 'react';
import { ChannelsListLeftContainer } from '../index';
import { Conversation } from '../../conversation/conversation';
import {
  AddChannelMembers,
  ChannelDetailsDrawer,
  ChannelInviteAcceptModal,
} from '@zonofi/comms-channels-stack';
import { MultiToast, MultiToastType } from '@zonofi/seller-design-system';
import {
  dispatch,
  getActionToastData,
  updateActionToastDataVisibility,
  useAppSelector,
  getCurrentChannelId,
  getInviteChannelData,
  updateInviteChannelData,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';

export const ChannelsListScreen: React.FC = () => {
  const { theme } = React.useContext(ThemeContext);
  const [openModal, setOpenModal] = useState(false);
  const [detailsDrawerSelectedTab, setDetailsDrawerSelectedTab] =
    useState<ChannelDetailsTabs>(ChannelDetailsTabs.ABOUT);
  const channelId = useAppSelector(getCurrentChannelId);
  const [detailsDrawerState, setDetailsDrawerState] = React.useState(false);

  const [isNewChannel, setIsNewChannel] = useState(false);
    const [tabSelection, setTabSelection] = useState('');

    const openChannelDetails = (selectedTab: ChannelDetailsTabs) => {
      setDetailsDrawerState(true);
      setDetailsDrawerSelectedTab(selectedTab);
    };

    const actionToastData = useAppSelector(getActionToastData);
    const inviteChannelData = useAppSelector(getInviteChannelData);

    return (
      <ListingPageBaseLayout
        colors={Object.values([
          theme.table.linearGradient.primary,
          theme.table.linearGradient.secondary,
        ])}
      >
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexRow,
            height: '100%',
            width: '100%',
          }}
        >
          <div
            style={{
              ...globalStyles.flex22Percent,
              ...globalStyles.displayFlex,
              ...globalStyles.flexRow,
              ...globalStyles.flex1,
              ...globalStyles.mB8,
              ...globalStyles.height100,
              minHeight: '86.5vh',
              overflow: 'auto',
              maxWidth: '110vw',
            }}
          >
            <div
              style={{
                width: 260,
                ...globalStyles.height100,
                ...globalStyles.displayFlex,
                ...globalStyles.flexColumn,
                ...globalStyles.flexColJcSpaceBetn,
                borderRight: `1px solid ${theme.communication.userChatBubbleBg}`,
                minHeight: '86.5vh',
              }}
            >
              <ChannelsListLeftContainer
                addChannelMembersModalOpen={(isNewChannel) => {
                  setOpenModal(true);
                  isNewChannel && setIsNewChannel(true);
                }}
                openDetailsDrawer={() => setDetailsDrawerState(true)}
              />
            </div>
            <div
              style={{
                width: '88%',
                ...globalStyles.displayFlex,
                ...globalStyles.alignSelfStretch,
                ...globalStyles.flex1,
                ...globalStyles.displayFlex,
                ...globalStyles.flexColumn,
                minHeight: '86.5vh',
                maxHeight: '86.5vh',
              }}
            >
              {!_.isEmpty(channelId) && (
                <Conversation
                  openDetailsDrawer={openChannelDetails}
                  addCustomerModal={() => setOpenModal(true)}
                />
              )}
            </div>
          </div>
        </div>
        <AddChannelMembers
          open={openModal}
          onClose={() => {
            setOpenModal(false);
            setIsNewChannel(false);
            setTabSelection('');
          }}
          isNewChannel={isNewChannel}
          tabSelection={tabSelection}
        />
        <ChannelDetailsDrawer
          open={detailsDrawerState && !openModal}
          selectedTab={detailsDrawerSelectedTab}
          setSelectedTab={setDetailsDrawerSelectedTab}
          onClose={() => setDetailsDrawerState(false)}
          onOpenAddChannelMembers={(val: string) => {
            setTabSelection(val);
            setOpenModal(true);
          }}
        />
        {actionToastData.visibility && (
          <MultiToast
            toastsInfoList={[
              {
                open: actionToastData.visibility,
                onClose: () => dispatch(updateActionToastDataVisibility(false)),
                toastType: MultiToastType.SUCCESS,
                onButtonClick: () => {},
                title: actionToastData.title,
                description: actionToastData.description,
                showButton: false,
              },
            ]}
          />
        )}
        {inviteChannelData?.modalOpen && (
          <ChannelInviteAcceptModal
            setModalOpen={() => {
              dispatch(
                updateInviteChannelData({
                  ...inviteChannelData,
                  modalOpen: false,
                })
              );
            }}
            modalOpen={inviteChannelData.modalOpen}
          />
        )}
      </ListingPageBaseLayout>
    );
};
