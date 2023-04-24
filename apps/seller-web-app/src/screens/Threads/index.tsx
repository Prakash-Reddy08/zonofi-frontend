//@ts-nocheck
import React, { useState, useEffect } from 'react';
import { View, Dimensions, Text } from 'react-native';
import {
  getPathFromState,
  useLinkTo,
  useNavigationState,
  useRoute,
} from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import { ThreadChannelDetailsLayout } from '../ThreadChannelDetails';
import {
  ChatsContainer,
  Events,
  ThreadContainer,
} from '@zonofi/seller-components';

// removed seller store

// import {
//   threadOperations,
//   unreadMessegeCountThread,
//   pubnubOperations,
//   dispatch,
// } from '@zonofi/seller-store';

export const ThreadsLayout = (props) => {
  const { width, height } = Dimensions.get('window');
  const [channelItem, setChannelItem] = useState();
  const [showChannelDetails, setShowChannelDetails] = useState(false);
  const [strechInput, setStreachInput] = useState();
  const [showEvents, setShowEvents] = useState(true);
  const linkTo = useLinkTo();
  const route = useRoute();
  //@ts-ignore
  const channelID = route?.params?.threadChannelID ?? '';
  console.log('route in chats layout', route);
  const state = useNavigationState((state) => state);
  let params = getPathFromState(state);
  let isIpad = false;
  if (width < 1024) {
    isIpad = true;
  }

  const onChannelPress = (item) => {
    console.log('onChannelPress', item);
    setShowEvents(false);
    // unreadMessegeCountThread();
    if (item && item.id) {
      linkTo(`/admin/threads/chat?threadChannelID=${item.id}`);
    } else {
      linkTo('/admin/threads/chat');
    }
  };

  useEffect(() => {
    addFCMChannels();
  }, []);

  const addFCMChannels = async () => {
    const fcmToken = await localStorage.getItem('fcmToken');

    // dispatch(
    //   pubnubOperations.addFCMChannel({
    //     fcmToken: fcmToken || '',
    //   })
    // );
  };

  const renderLayout = () => {
    if (params.startsWith('/threadDetails')) {
      return (
        <View style={{ flex: 0.7 }}>
          <ThreadChannelDetailsLayout
            {...route}
            onCloseChannelDetails={() =>
              linkTo(`/admin/threads/chat?threadChannelID=${channelID}`)
            }
            isThreadChannel={true}
          />
        </View>
      );
    } else if (showEvents) {
      return (
        <View style={{ flex: 0.7, backgroundColor: '#21222b' }}>
          <Events onCloseEvent={() => setShowEvents(false)} />
        </View>
      );
    }
  };
  useEffect(() => {
    if (channelID) {
      // dispatch(
      //   threadOperations.updateThread({
      //     id: channelID,
      //     //@ts-ignore
      //     unreadMessageCount: 0,
      //   })
      // );
    }
  }, [route]);

  return (
    <View style={{ flex: 1 }}>
      {
        <View style={{ flexDirection: 'row', flex: 1 }}>
          <LinearGradient
            colors={
              //@ts-ignore
              strechInput > 0 ? ['#21222b', '#21222b'] : ['#21222b', '#000000']
            }
            start={{ y: 0.0, x: 0.0 }}
            end={{ y: 1.0, x: 0.0 }}
            style={{
              width:
                channelID ||
                params.startsWith('/threadDetails') ||
                //@ts-ignore
                strechInput > 0
                  ? 296
                  : '100%',
            }}
          >
            <ThreadContainer
              onChannelPress={onChannelPress}
              selectedChannelId={channelID}
              {...props}
              params={params}
              route={route}
              setStreachInput={setStreachInput}
            />
          </LinearGradient>
          <View style={{ flex: 1 }}>
            {channelID || params.startsWith('/threadDetails') ? (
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
                      isThreadChannel={true}
                      onShowChannelDetails={() => setShowChannelDetails(true)}
                      onShowEvents={() => {
                        linkTo(
                          `/admin/threads/chat?threadChannelID=${channelID}`
                        );
                        setShowEvents(true);
                      }}
                      channelID={channelID}
                    />
                  )}
                </View>x
                {renderLayout()}
              </View>
            ) : (
              <LinearGradient
                colors={['#21222b', '#000000']}
                start={{ y: 0.0, x: 0.0 }}
                end={{ y: 1.0, x: 0.0 }}
                style={{
                  height: '237rem',
                }}
              ></LinearGradient>
            )}
          </View>
        </View>
      }
    </View>
  );
};
