import React, { useEffect, useState } from 'react';
import {
  globalStyles,
  ThemeContext,
  ChannelDetailsTabs,
  Theme,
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
} from '@zonofi/seller-rtk-store';
import { CreateThreadPanel } from '../create-thread-panel/create-thread-panel';
import { OrderDrawer } from '../order-drawer/order-drawer';

const getStyles = (theme: Theme): Record<string, React.CSSProperties> => ({
  main: {
    ...globalStyles.displayFlex,
    ...globalStyles.flexRow,
    height: '100%',
    width: '100%',
    borderColor: '#BFC0C2',
    borderStyle: 'solid',
    borderLeftWidth: 1,
    borderTopWidth: 1,
    // borderBottomWidth: 1,
    borderTopLeftRadius: 4,
    borderBottomLeftRadius: 4,
  },
  container: {
    ...globalStyles.flex22Percent,
    ...globalStyles.displayFlex,
    ...globalStyles.flexRow,
    ...globalStyles.flex1,
    ...globalStyles.mB8,
    ...globalStyles.height100,
    minHeight: '86.5vh',
    overflow: 'auto',
    maxWidth: '110vw',
  },
  leftSection: {
    ...globalStyles.height100,
    ...globalStyles.displayFlex,
    ...globalStyles.flexColumn,
    ...globalStyles.flexColJcSpaceBetn,
    width: 360,
    // minHeight: '86.5vh',
    borderRight: `1px solid ${theme.communication.userChatBubbleBg}`,
  },
  middleSection: {},
  rightSection: {
    // width: '88%',
    overflow: 'hidden',
    ...globalStyles.displayFlex,
    ...globalStyles.alignSelfStretch,
    ...globalStyles.flex1,
    ...globalStyles.flexColumn,
    boxShadow: '0px 3px 10px 4px #00000014',
  },
});

export const ThreadsListScreen: React.FC = () => {
  const { theme } = React.useContext(ThemeContext);
  const styles = getStyles(theme);
  const [detailsDrawerSelectedTab, setDetailsDrawerSelectedTab] =
    useState<ChannelDetailsTabs>(ChannelDetailsTabs.ABOUT);
  const [detailsDrawerState, setDetailsDrawerState] = React.useState(false);
  
  // const [fetchSelectedCustomerDetails] = useGetCustomerByIdQuery

  const openChannelDetails = (selectedTab: ChannelDetailsTabs) => {
    setDetailsDrawerState(true);
    setDetailsDrawerSelectedTab(selectedTab);
  };

  const isCreateNewThread = useAppSelector(getIsCreateNewThread);

  const orderDrawerState = useAppSelector(getViewOrderDrawerState);
  const { state: orderDrawerOpen, orderId, customerId } = orderDrawerState;
  const closeOpenDrawer = () => {
    dispatch(
      updateViewOrderDrawerState({ state: false, orderId: 0, customerId: '' })
    );
  };

  const currentChannel = useAppSelector(getCurrentChannel);

  useEffect(() => {
    if(currentChannel?.id){

    }
  },[currentChannel])

  console.log('currentChannel: ', currentChannel)
  return (
    <div
      style={{
        display: 'flex',
        flex: 1,
        border: '1px solid #BFC0C2',
        borderRadius: 4,
        margin: 8,
        background: colors.white.color,
      }}
    >
      <ThreadsListLeftContainer />
      <div
        style={{
          flex: 1,
          borderLeft: '1px solid #BFC0C2',
          display: 'flex',
        }}
      >
        {isCreateNewThread ? (
          <CreateThreadPanel />
        ) : (
          <Conversation openDetailsDrawer={openChannelDetails} />
        )}
        {currentChannel?.id && (
          <div style={{ width: 360, borderLeft: '1px solid #BFC0C2' }}>
            <div style={{ borderBottom: '1px solid #BFC0C2' }}>
              <div style={{ display: 'flex' }}></div>
              <span>{currentChannel?.channelName}</span>
              {/* <span>{}</span>
              <span></span> */}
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

  // return (
  //   <div
  //     style={{
  //       display: 'flex',
  //       flexDirection: 'row',
  //       overflow: 'hidden',
  //       margin: 8,
  //       gap: 4,
  //       borderBottom: '1px solid #BFC0C2',
  //       borderBottomLeftRadius: 4,
  //       borderBottomRightRadius: 4,
  //     }}
  //   >
  //     <div
  //       style={{
  //         borderRadius: 4,
  //         overflow: 'hidden',
  //         flex: 1,
  //         padding: 0,
  //         height: '100%',
  //         // minHeight: '91.2vh',
  //       }}
  //     >
  //       <main style={styles.main}>
  //         <div style={styles.container}>
  //           <section style={styles.leftSection}>
  //             <ThreadsListLeftContainer />
  //           </section>
  //           <section style={styles.rightSection}>
  //             {isCreateNewThread ? (
  //               <CreateThreadPanel />
  //             ) : (
  //               <Conversation openDetailsDrawer={openChannelDetails} />
  //             )}
  //           </section>
  //         </div>
  //       </main>
  //     </div>
  //   </div>
  // );
};
