import {
  ChannelDetailsTabs,
  ListingPageBaseLayout,
  ThemeContext,
  globalStyles,
  MultiToastType,
  MultiToast,
  colors,
} from '@zonofi/shared';
import React, { useState } from 'react';
import { ChannelsListLeftContainer } from '../index';
import { Conversation } from '../../conversation/conversation';
import {
  AddChannelMembers,
  ChannelDetailsDrawer,
  ChannelInviteAcceptModal,
} from '@zonofi/comms-channels-stack';
import {
  dispatch,
  getActionToastData,
  updateActionToastDataVisibility,
  useAppSelector,
  getInviteChannelData,
  updateInviteChannelData,
} from '@zonofi/seller-rtk-store';

const getStyles = (): Record<string, React.CSSProperties> => ({
  container: {
    display: 'flex',
    flex: 1,
    border: '1px solid #DFE0E0',
    borderRadius: 4,
    margin: 8,
    background: colors.white.color,
    overflow: 'hidden',
  },
  content: {
    flex: 1,
    borderLeft: '1px solid #DFE0E0',
    display: 'flex',
  },
});

export const ChannelsListScreen: React.FC = () => {
  const { theme } = React.useContext(ThemeContext);
  const styles = getStyles();
  const [openModal, setOpenModal] = useState(false);
  const [detailsDrawerSelectedTab, setDetailsDrawerSelectedTab] =
    useState<ChannelDetailsTabs>(ChannelDetailsTabs.ABOUT);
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
    <div style={styles.container}>
      <ChannelsListLeftContainer
        addChannelMembersModalOpen={(isNewChannel) => {
          setOpenModal(true);
          isNewChannel && setIsNewChannel(true);
        }}
        openDetailsDrawer={() => setDetailsDrawerState(true)}
      />
      <div style={styles.content}>
        <Conversation
          openDetailsDrawer={openChannelDetails}
          addCustomerModal={() => setOpenModal(true)}
        />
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
    </div>
  );
};
