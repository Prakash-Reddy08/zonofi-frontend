import React, { useState } from 'react';
import {
  ChannelDetailsTabs,
  MultiToast,
  MultiToastType,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import { Conversation } from '../../conversation/conversation';
import { ThreadsListLeftContainer } from '../threads-list-left-container';
import { ChannelDetailsDrawer } from '@zonofi/comms-channels-stack';
import {
  getIsCreateNewThread,
  getViewOrderDrawerState,
  useAppSelector,
  updateViewOrderDrawerState,
  dispatch,
  getCurrentChannel,
  getActionToastData,
  updateActionToastDataVisibility,
} from '@zonofi/seller-rtk-store';
import { CreateThreadPanel } from '../create-thread-panel/create-thread-panel';
import { OrderDrawer } from '../order-drawer/order-drawer';
import { ThreadListCustomerDetails } from '../threads-list-customer-details/threads-list-customer-details';

const getStyles = (): Record<string, React.CSSProperties> => ({
  root: {
    display: 'flex',
    flex: 1,
    border: '1px solid #BFC0C2',
    borderRadius: 4,
    margin: 8,
    background: colors.white.color,
    overflow: 'hidden',
  },
  content: {
    flex: 1,
    borderLeft: '1px solid #BFC0C2',
    display: 'flex',
  },
});

export const ThreadsListScreen: React.FC = () => {
  const styles = getStyles();
  const { theme } = React.useContext(ThemeContext);
  const [detailsDrawerSelectedTab, setDetailsDrawerSelectedTab] =
    useState<ChannelDetailsTabs>(ChannelDetailsTabs.ABOUT);
  const [detailsDrawerState, setDetailsDrawerState] = React.useState(false);

  const openChannelDetails = (selectedTab: ChannelDetailsTabs) => {
    setDetailsDrawerState(true);
    setDetailsDrawerSelectedTab(selectedTab);
  };

  const isCreateNewThread = useAppSelector(getIsCreateNewThread);
  const currentChannel = useAppSelector(getCurrentChannel);

  const orderDrawerState = useAppSelector(getViewOrderDrawerState);

  const orderDrawerOpen = orderDrawerState?.state;

  React.useEffect(() => {
    //  updating root css variables value  as per env
    document.documentElement.style.setProperty(
      '--chat--light__hover--1',
      theme.secondary
    );
  }, []);

  const actionToastData = useAppSelector(getActionToastData);

  return (
    <div style={styles.root}>
      <ThreadsListLeftContainer />
      <div style={styles.content}>
        {isCreateNewThread ? (
          <CreateThreadPanel />
        ) : (
          <Conversation openDetailsDrawer={openChannelDetails} />
        )}
        {/* {currentChannel?.id && <ThreadListCustomerDetails />} */}
      </div>
      <ChannelDetailsDrawer
        isThread={true}
        open={detailsDrawerState}
        selectedTab={detailsDrawerSelectedTab}
        setSelectedTab={setDetailsDrawerSelectedTab}
        onClose={() => setDetailsDrawerState(false)}
        onOpenAddChannelMembers={(val: string) => {
          // setTabSelection(val);
          // setOpenModal(true);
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
      {orderDrawerOpen && (
        <div style={{ width: '30%' }}>
          <OrderDrawer />
        </div>
      )}
    </div>
  );
};
