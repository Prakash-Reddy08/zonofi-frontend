import React, { useState, useEffect } from 'react';
import { View, Dimensions, Text } from 'react-native';
import {
  getPathFromState,
  useLinkTo,
  useNavigationState,
  useRoute,
} from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import {
  ChatsContainer,
  WorkspaceContainer,
  TimeLine,
} from '@zonofi/seller-components';
import { ChannelDetailsLayout } from '../ChannelDetails';

// removed seller store

// import {
//   workspacesOperations,
//   userOperations,
//   linkedWorkspacesOperations,
//   channelsOperations,
//   dispatch,
//   pubnubOperations,
//   unreadMessegeObjectDecreaseInTree,
//   getChannelsLastRefreshedDateTime,
//   useAppSelector,
//   eventsOperations,
// } from '@zonofi/seller-store';
import { connect } from 'react-redux';
import { getEvents, store } from '@zonofi/seller-rtk-store';
import { AnalyticsService } from '@zonofi/seller-utilities';

const MarketPromotionLabel = 'Marketing Promotions';

const ChatsLayout = (props) => {
  const { width, height } = Dimensions.get('window');
  const [channelItem, setChannelItem] = useState();
  const [showChannelDetails, setShowChannelDetails] = useState(false);
  const [showEvents, setShowEvents] = useState(true);
  // const events = useAppSelector(() => getEvents(store.getState()));
  const linkTo = useLinkTo();
  const route = useRoute();

  console.log('Utkarsha routes', route);
  //@ts-ignore
  const channelID = route?.params?.channelID ?? '';
  //@ts-ignore
  let orderId = route?.params?.orderId ?? '';
  console.log('route in chats layout', route);
  const state = useNavigationState((state) => state);
  // let params = getPathFromState(state);
  // console.log('q63872', params);
  console.log('dim', width, height);
  let isIpad = false;
  if (width < 1024) {
    isIpad = true;
  }

  // const lastRefreshedDateTime = useAppSelector(
  //   getChannelsLastRefreshedDateTime
  // );

  const onChannelPress = (item) => {
    if (item?.channelName === MarketPromotionLabel) {
      AnalyticsService.logEvent({
        category: 'Channel',
        action: 'channel_market_promotion_clicked',
      });
    }
    console.log('onChannelPress', item);
    setShowEvents(true);
    if (item && item.id) {
      linkTo(`/admin/channels/chat?channelID=${item.id}`);
      if (item.channelType === 'C') {
        let payload = {
          id: item.id,
          unreadMessageCount: item.unreadMessageCount,
        };
        // unreadMessegeObjectDecreaseInTree(payload);
      }
    } else {
      linkTo('/admin/channels/chat');
    }
  };

  useEffect(() => {
    addFCMChannels();
  }, []);

  // useEffect(() => {
  //   let {
  //     recentlyViewedChannelId: id,
  //     workspaceData,
  //     user,
  //     principals,
  //   } = props;
  //   console.log('in check recent', id, workspaceData, params, user.workspaceId);
  //   console.log('props21321321', props, !id);

  //   const nowUtc = new Date().valueOf() * 10000;
  //   if (user.workspaceId && params.startsWith('/channels')) {
  //     if (!channelID) {
  //       id = workspaceData?.defaultChannelId;
  //       console.log('workspaceData', workspaceData, id);
  //       if (workspaceData?.defaultChannelId) {
  //         onChannelPress({ id });

  //         dispatch(
  //           pubnubOperations.updateLastUnreadMessegeTimetoken({
  //             channelsId: id,
  //             time: nowUtc,
  //           })
  //         );
  //         dispatch(channelsOperations.getChannelMembers({ id: id }));
  //       } else {
  //         if (principals?.length) {
  //           let channels = principals[0]?.channels
  //             ? //@ts-ignore
  //               channelsOperations.getChannelsById(principals[0]?.channels)
  //             : [];
  //           let defaultChannel = channels.filter(
  //             (channel) => channel?.isDefault
  //           );

  //           dispatch(
  //             pubnubOperations.updateLastUnreadMessegeTimetoken({
  //               channelsId: defaultChannel[0],
  //               time: nowUtc,
  //             })
  //           );
  //           dispatch(
  //             channelsOperations.getChannelMembers({ id: defaultChannel[0] })
  //           );

  //           onChannelPress(defaultChannel[0]);
  //         } else {
  //           let channels = workspaceData?.channels
  //             ? //@ts-ignore
  //               channelsOperations.getChannelsById(workspaceData?.channels)
  //             : [];
  //           let defaultChannel = channels.filter(
  //             (channel) => channel?.isDefault
  //           );

  //           dispatch(
  //             pubnubOperations.updateLastUnreadMessegeTimetoken({
  //               channelsId: defaultChannel[0],
  //               time: nowUtc,
  //             })
  //           );

  //           dispatch(
  //             channelsOperations.getChannelMembers({ id: defaultChannel[0] })
  //           );
  //           onChannelPress(defaultChannel[0]);
  //         }
  //       }
  //     } else if ((id && !channelID) || (id && channelID && channelID !== id)) {
  //       console.log('in check recent1', id);
  //       onChannelPress({ channelID });
  //       dispatch(
  //         pubnubOperations.updateLastUnreadMessegeTimetoken({
  //           channelsId: channelID,
  //           time: nowUtc,
  //         })
  //       );

  //       dispatch(channelsOperations.getChannelMembers({ id: channelID }));
  //     }
  //   }
  // }, [props.user.workspaceId]);

  useEffect(() => {
    // let { user, recentlyViewedChannelId } = props;
    // if (channelID && channelID !== recentlyViewedChannelId) {
    //   props.updateRecentlyViewedChannelInWorkspace({
    //     id: user.workspaceId,
    //     recentlyViewedChannelId: channelID,
    //   });
    //   const date = new Date();
    //   const nowUtc = new Date().valueOf() * 10000;
    //   dispatch(
    //     pubnubOperations.updateLastUnreadMessegeTimetoken({
    //       channelsId: channelID,
    //       time: nowUtc,
    //     })
    //   );
    //   dispatch(channelsOperations.getChannelMembers({ id: channelID }));
    // }
  }, [channelID]);

  const addFCMChannels = async () => {
    // const fcmToken = await localStorage.getItem('fcmToken');

    // dispatch(
    //   pubnubOperations.addFCMChannel({
    //     fcmToken: fcmToken || '',
    //   })
    // );
  };

  const renderLayout = () => {
    // if (params.startsWith('/details')) {
    //   return (
    //     <View style={{ flex: 0.7 }}>
    //       <ChannelDetailsLayout
    //         {...route}
    //         onCloseChannelDetails={() =>
    //           linkTo(`/admin/channels/chat?channelID=${channelID}`)
    //         }
    //         isThreadChannel={false}
    //       />
    //     </View>
    //   );
    // } else if (showEvents) {
    //   return (
    //     <View style={{ flex: 0.7, backgroundColor: '#21222b' }}>
    //       <TimeLine
    //         workSpaceId={props?.workspaceData?.id}
    //         events={events}
    //         lastRefreshedDateTime={lastRefreshedDateTime}
    //         selectedPrincipal={''}
    //         workspaceObject={props?.workspaceData}
    //       />
    //     </View>
    //   );
    // }
    return null;
  };

  return (
    <View style={{ flex: 1 }}>
      <View style={{ flexDirection: 'row', flex: 1 }}>
        <View
          style={{
            // flex: isIpad ? 0.1 : 0.3,
            backgroundColor: '#21222b',
            // maxHeight: height,
            minWidth: 260,
          }}
        >
          <WorkspaceContainer
            onChannelPress={onChannelPress}
            selectedChannelId={channelID}
            {...props}
          />
        </View>

        <View style={{ flex: 1 }}>
          {/* {channelID || params.startsWith('/channelDetails') ? (
            <View style={{ flex: 1, flexDirection: 'row' }}>
              <View
                style={{
                  flex: 1,
                }}
              >
                {!!channelID && (
                  <ChatsContainer
                    channelItem={channelItem}
                    {...props}
                    isThreadChannel={false}
                    onShowChannelDetails={() => setShowChannelDetails(true)}
                    onShowEvents={() => {
                      linkTo(`/admin/channels/chat?channelID=${channelID}`);
                      setShowEvents(true);
                    }}
                    channelID={channelID}
                  />
                )}
              </View>
              {renderLayout()}
            </View>
          ) : (
            <LinearGradient
              colors={['#21222b', '#000000']}
              start={{ y: 0.0, x: 0.0 }}
              end={{ y: 1.0, x: 0.0 }}
              style={{
                backgroundColor: 'yellow',
                justifyContent: 'center',
                alignItems: 'center',
                flex: 1,
              }}
            >
              <View>
                <Text>Click on Channels for chat</Text>
              </View>
            </LinearGradient>
          )} */}
        </View>
      </View>
    </View>
  );
};

const mapStateToProps = () => {
  // const user = userOperations.getUser();
  // //@ts-ignore
  // const workspaceData = workspacesOperations.getWorkspaceById(user.workspaceId);
  // //@ts-ignore
  // const recentlyViewedChannelId = workspaceData?.recentlyViewedChannelId ?? '';
  // const workspaceId = user?.workSpaceId;
  // const events = eventsOperations.getAllEventsInWorkspace({ workspaceId });

  // return {
  //   user,
  //   recentlyViewedChannelId,
  //   workspaceData,
  //   events,
  //   principals:
  //     workspaceData?.principals && workspaceData?.principals.length
  //       ? //@ts-ignore
  //         linkedWorkspacesOperations.getLinkedWorkspacesById(
  //           workspaceData.principals
  //         )
  //       : [],
  // };
};

const mapDispatchToProps = {
  // updateRecentlyViewedChannelInWorkspace:
  //   workspacesOperations.updateRecentlyViewedChannelInWorkspace,
};

export default connect(mapStateToProps, mapDispatchToProps)(ChatsLayout);
// // ****************************************************************************************************************************

// import Home from 'Features/Home/index'
// import React from 'react';
// import LinearGradient from 'react-native-linear-gradient';

// const HomeScreen = (props) => {
//   return (
//     <LinearGradient
//       colors={['#21222b', '#000000']}
//       start={{ y: 0.0, x: 0.0 }}
//       end={{ y: 1.0, x: 0.0 }}
//       style={{
//         flex: 1,
//       }}>
//         <Home {...props}/>
//     </LinearGradient>
//   );
// };

// export default HomeScreen;
