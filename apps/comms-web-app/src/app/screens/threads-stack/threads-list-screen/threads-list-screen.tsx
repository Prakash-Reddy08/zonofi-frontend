import React, { useEffect, useState } from 'react';
import {
  globalStyles,
  ThemeContext,
  ChannelDetailsTabs,
  Theme,
  colors,
  Avatar,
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
  useLazySearchCustomerQuery,
  getWorkspaceId,
} from '@zonofi/seller-rtk-store';
import { CreateThreadPanel } from '../create-thread-panel/create-thread-panel';
import { OrderDrawer } from '../order-drawer/order-drawer';
import { Skeleton } from '@mui/material';
import { COMMS_SVGS } from '@zonofi/communication-components';

const getStyles = (theme: Theme): Record<string, React.CSSProperties> => ({
  root: {
    display: 'flex',
    flex: 1,
    border: '1px solid #BFC0C2',
    borderRadius: 4,
    margin: 8,
    background: colors.white.color,
  },
  content: {
    flex: 1,
    borderLeft: '1px solid #BFC0C2',
    display: 'flex',
  },
  avatarTitle: {
    display: 'flex',
    marginBottom: 8,
    alignItems: 'center',
  },
  channelDetailsContainer: {
    padding: '12px 14px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'stretch',
    borderBottom: '1px solid #BFC0C2',
  },
  channelDetailsValue: {
    ...theme.fontConfig.regular,
    fontSize: 12,
    marginBottom: 5,
    display: 'flex',
    alignItems: 'center',
  },
  channelDetailsHeader: {
    ...theme.fontConfig.semiBold,
    fontSize: 14,
    marginBottom: 5,
  },
});

export const ThreadsListScreen: React.FC = () => {
  const { theme } = React.useContext(ThemeContext);
  const styles = getStyles(theme);
  const [detailsDrawerSelectedTab, setDetailsDrawerSelectedTab] =
    useState<ChannelDetailsTabs>(ChannelDetailsTabs.ABOUT);
  const [detailsDrawerState, setDetailsDrawerState] = React.useState(false);

  const [fetchSelectedCustomerDetails, fetchSelectedCustomerDetailsResponse] =
    useLazySearchCustomerQuery();

  const workspaceId = useAppSelector(getWorkspaceId);

  const openChannelDetails = (selectedTab: ChannelDetailsTabs) => {
    setDetailsDrawerState(true);
    setDetailsDrawerSelectedTab(selectedTab);
  };

  const isCreateNewThread = useAppSelector(getIsCreateNewThread);
  const currentChannel = useAppSelector(getCurrentChannel);

  const orderDrawerState = useAppSelector(getViewOrderDrawerState);
  const { state: orderDrawerOpen, orderId, customerId } = orderDrawerState;
  const closeOpenDrawer = () => {
    dispatch(
      updateViewOrderDrawerState({ state: false, orderId: 0, customerId: '' })
    );
  };

  const renderWithSkeleton = (value) => {
    return fetchSelectedCustomerDetailsResponse?.isFetching ? (
      <Skeleton
        animation="wave"
        variant="text"
        sx={{ fontSize: '1rem' }}
        width={100}
      />
    ) : (
      value
    );
  };

  useEffect(() => {
    if (currentChannel?.customerId) {
      fetchSelectedCustomerDetails({
        workspaceId: workspaceId,
        inviteId: currentChannel?.customerId,
        includeInactive: true,
        includeCFA: true,
      });
    }
  }, [currentChannel]);

  console.log('currentChannel: ', currentChannel);
  return (
    <div style={styles.root}>
      <ThreadsListLeftContainer />
      <div style={styles.content}>
        {isCreateNewThread ? (
          <CreateThreadPanel />
        ) : (
          <Conversation openDetailsDrawer={openChannelDetails} />
        )}
        {currentChannel?.id && (
          <div style={{ width: 360, borderLeft: '1px solid #BFC0C2' }}>
            <div style={styles.channelDetailsContainer}>
              <div style={styles.avatarTitle}>
                <Avatar title={currentChannel?.channelName} size={24} />
                <div style={{ marginRight: 5 }}>
                  <span style={styles.channelDetailsHeader}>
                    {currentChannel?.channelName}
                  </span>
                  <span style={styles.channelDetailsValue}>
                    {renderWithSkeleton(
                      fetchSelectedCustomerDetailsResponse?.data?.stateDetails
                        ?.name
                    )}
                  </span>
                </div>
              </div>
              <span style={styles.channelDetailsValue}>
                <COMMS_SVGS.MemberIcon
                  width={18}
                  height={18}
                  style={{ marginRight: 5 }}
                />
                {renderWithSkeleton(
                  fetchSelectedCustomerDetailsResponse?.data?.name
                )}
              </span>
              <span style={styles.channelDetailsValue}>
                {renderWithSkeleton(
                  fetchSelectedCustomerDetailsResponse?.data?.telephone
                    ? `+91 ${fetchSelectedCustomerDetailsResponse?.data?.telephone?.substring(
                        3
                      )}`
                    : ''
                )}
              </span>
              <span style={styles.channelDetailsValue}>
                <COMMS_SVGS.Email
                  width={18}
                  height={18}
                  style={{ marginRight: 5 }}
                />
                {renderWithSkeleton(
                  fetchSelectedCustomerDetailsResponse?.data?.email
                )}
              </span>
            </div>
          </div>
        )}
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
      {orderDrawerOpen && (
        <div style={{ width: '30%' }}>
          <OrderDrawer
            open={orderDrawerOpen}
            orderId={orderId}
            onClose={closeOpenDrawer}
            customerId={customerId}
          />
        </div>
      )}
    </div>
  );
};
