import { colors } from '@zonofi/shared';
import React, { useState } from 'react';
import { ChannelsListLeftContainer } from '../index';
import { ConversationView } from '../../conversation/conversation-view';
import {
  AddChannelMembers,
  ChannelDetailsDrawerV2,
  ChannelInviteAcceptModal,
  SyncWAppGroups,
} from '@zonofi/comms-channels-stack';
import {
  dispatch,
  getActionToastData,
  updateActionToastDataVisibility,
  useAppSelector,
  getInviteChannelData,
  updateInviteChannelData,
  MultiToastType,
} from '@zonofi/seller-rtk-store';
import { MultiToast } from '@zonofi/seller-design-system';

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
  const styles = getStyles();
  const [openModal, setOpenModal] = useState(false);
  const [detailsDrawerState, setDetailsDrawerState] = React.useState(false);

  const [isNewChannel, setIsNewChannel] = useState(false);
  const [tabSelection, setTabSelection] = useState('');
  const [openWAppDrawer, setOpenWAppDrawer] = useState(false);

  const openChannelDetails = (val: boolean) => {
    setDetailsDrawerState(val);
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
        onSyncWhatsAppGroups={() => setOpenWAppDrawer(true)}
      />
      <div style={styles.content}>
        <ConversationView
          setDetailsDrawer={openChannelDetails}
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
        variant="channel"
      />
      {/* <ChannelDetailsDrawer
        open={detailsDrawerState && !openModal}
        onClose={() => setDetailsDrawerState(false)}
        onOpenAddChannelMembers={(val: string) => {
          setTabSelection(val);
          setOpenModal(true);
        }}
          /> */}
      {detailsDrawerState && !openModal && (
        <ChannelDetailsDrawerV2
          openChannelDetails={detailsDrawerState && !openModal}
          setOpenChannelDetails={setDetailsDrawerState}
          screen="channel"
        />
      )}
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
      <SyncWAppGroups open={openWAppDrawer} setOpen={setOpenWAppDrawer} />
    </div>
  );
};
