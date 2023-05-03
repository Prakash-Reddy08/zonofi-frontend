import React, { useState, useEffect } from 'react';
import { useIsFocused, useLinkTo } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
// import { ChatHeader } from '@zonofi/seller-chats-stack';

import { ChannelsStackNavProps } from '../../../navigation/stack-param-list';
import {
  addChannelMessages,
  dispatch,
  getChannelById,
  getMessagesByFilteringChannelId,
  getUserData,
  updateChannel,
  useLazyGetChannelMembersQuery,
} from '@zonofi/seller-rtk-store';
import { useAppSelector, usePubNubService } from '@zonofi/seller-utilities';
import {
  BackHandler,
  Dimensions,
  InteractionManager,
  View,
  ActivityIndicator,
} from 'react-native';
import _ from 'lodash';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Conversation, ChatHeader } from '@zonofi/seller-chats-stack';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import { isWeb } from '@zonofi/shared';
import { useNavigate } from 'react-router-dom';

export const ChatBoxScreen: React.FC<
  ChannelsStackNavProps<'ChatBoxScreen'>
> = ({ navigation, route }) => {
  //   const route = useRoute();
  // const navigation = useNavigation();
  const navigate = useNavigate();
  const isFocused = useIsFocused();
  const channelID = route?.params?.channelId ?? '';
  console.log(channelID, 'chatBoxScreens');
  const channel = getChannelById(channelID);
  const user = useAppSelector(getUserData);

  // const messages = useAppSelector((state) => {
  //   getMessagesByChannelID(channelID).map((message: MessageModel) => {
  //     return {
  //       ...message,
  //       user: { ...message?.user, _id: message?.user?.id },
  //     };
  //   });
  // });
  const messages = useAppSelector((state) => {
    const messagess = getMessagesByFilteringChannelId(state, channelID);
    return messagess;
  });
  const threadsData = [];
  const [selectedMessage, setSelectedMessage] = useState({});
  const [replyingFor, setReplyingFor] = useState({});
  const [dontShowLoadEarlier, setDontShowLoadEarlier] = useState({});
  const [lastMsgFetchedTimetoken, setLastMsgFetchedTimetoken] = useState({});
  const [isLoadingEarlier, setIsLoadingEarlier] = useState({});
  const [isImagesModalActive, setIsImagesModalActive] = useState(false);
  const [isDocumentModalActive, setIsDocumentModalActive] = useState(false);
  const [isPreviewImageModalActive, setIsPreviewImageModalActive] =
    useState(false);
  const [hideInput, setHideInput] = useState(false);
  const [modeType, setModeType] = useState('');
  const MESSAGE_COUNT = 20;
  const { getHistoryMessages } = usePubNubService();
  const [fetchChannelMembers] = useLazyGetChannelMembersQuery();
  const [isLoading, setIsLoading] = useState(false);

  const updateHistoryStates = (response) => {
    setIsLoading(false);
    setIsLoadingEarlier({ ...isLoadingEarlier, [channelID]: false });
    if (response && !_.isEmpty(response.channels)) {
      const messagesList = response.channels[channelID];
      let lastMsgTimetoken = lastMsgFetchedTimetoken;
      for (let i = 0; i < messagesList.length; i++) {
        const timetoken = messagesList[i].timetoken;
        const pMessage = { ...messagesList[i].message };
        if (pMessage) {
          if (!lastMsgTimetoken || timetoken < lastMsgTimetoken) {
            lastMsgTimetoken = timetoken;
          }
        }
      }

      setLastMsgFetchedTimetoken({
        ...lastMsgFetchedTimetoken,
        [channelID]: lastMsgTimetoken,
      });

      if (messagesList.length < MESSAGE_COUNT) {
        setDontShowLoadEarlier({
          ...dontShowLoadEarlier,
          [channelID]: true,
        });
      }
    } else {
      setDontShowLoadEarlier({
        ...dontShowLoadEarlier,
        [channelID]: true,
      });
    }
  };

  const getMessagesFromPubnub = async (props) => {
    setIsLoadingEarlier({ ...isLoadingEarlier, [channelID]: true });
    const channelDetails = channel;
    let subscriptionDate;
    let unSubscriptionDate;

    channelDetails &&
      channelDetails.members &&
      channelDetails.members.map((el) => {
        if (el?.user?.id === user?.id) {
          subscriptionDate =
            el.subscriptionDate && Date.parse(el?.subscriptionDate);
          unSubscriptionDate =
            el.unSubscriptionDate && Date.parse(el?.unSubscriptionDate);
        }
      });

    const payload: any = {
      channels: [channelID],
      count: MESSAGE_COUNT,
    };
    //// to set Start.
    if (!lastMsgFetchedTimetoken[channelID] && unSubscriptionDate) {
      payload.start = unSubscriptionDate;
    }
    // to set a end.
    if (subscriptionDate) {
      payload.end = subscriptionDate;
    }
    if (lastMsgFetchedTimetoken[channelID] > subscriptionDate) {
      payload.start = lastMsgFetchedTimetoken[channelID];
    }
    if (user) {
      await getHistoryMessages(channel, payload, updateHistoryStates);
    }
  };

  ////
  const hardwareBackPress = () => {
    if (
      isImagesModalActive ||
      isPreviewImageModalActive ||
      isDocumentModalActive
    ) {
      setIsImagesModalActive(false);
      setIsPreviewImageModalActive(false);
      setIsDocumentModalActive(false);
    } else {
      navigation.goBack();
    }
    return true;
  };

  useEffect(() => {
    BackHandler.addEventListener('hardwareBackPress', hardwareBackPress);
    return () => {
      BackHandler.removeEventListener('hardwareBackPress', hardwareBackPress);
    };
  }, [isImagesModalActive, isPreviewImageModalActive, isDocumentModalActive]);

  useEffect(() => {
    setIsLoading(true);
    InteractionManager.runAfterInteractions(() => {
      // console.log('channel in mount chats234', channel);
      if (!_.isEmpty(channel)) {
        getMessagesFromPubnub(channel);
      }
    });
    setIsImagesModalActive(false);
    setIsPreviewImageModalActive(false);
    setIsDocumentModalActive(false);
    fetchChannelMembers({
      id: channelID,
    });
  }, [channelID]);

  useEffect(() => {
    buildLocalStorage();
  }, [isFocused]);

  const buildLocalStorage = async () => {
    const type = await AsyncStorage.getItem('modeType');
    setModeType(type);
  };

  useEffect(() => {
    InteractionManager.runAfterInteractions(() => {
      // console.log('channel in mount chats', channel);

      if (!channel) {
        alert('Problem loading chats! Please try again.');
      } else {
        const updateData: any = {
          ...channel,
          unreadMessageCount: 0,
        };

        dispatch(updateChannel(updateData));
      }
    });
  }, [channelID, channel?.unreadMessageCount]);

  const { width, height } = Dimensions.get('window');
  let isIpad = false;
  if (width < 1024) {
    isIpad = true;
  }

  const headerCount = channel?.membersCount ?? channel?.membersCount;
  const membersCountChannel: any =
    channel?.accessType === 'PVT' ? headerCount : 0;

  const handleSelectedMessage = (msg) => {
    setSelectedMessage(msg);
  };
  const handleReply = (msg) => {
    // console.log('handleReply', msg);
    if (msg) {
      setReplyingFor(msg);
    }
  };

  const resetReplyingFor = () => {
    setReplyingFor({});
  };

  const onShowOverlay = (bool: boolean) => {
    console.log(onShowOverlay, bool);
    setIsImagesModalActive(bool);
  };

  const onShowPreviewImage = (bool) => {
    setIsPreviewImageModalActive(bool);
  };

  const onShowPreviewDocuments = (bool) => {
    // console.log('onShowPreviewDocuments', bool);
    setIsDocumentModalActive(bool);
  };

  ///// Logic for keyBoard disable state
  useEffect(() => {
    if (channel?.accessType === 'ALL') {
      setHideInput(false);
    } else {
      channel &&
        channel.members &&
        channel.members.map((el) => {
          if (user.id === el.user.id) {
            if (el.isRemoved === true || el.hasLeft === true) {
              setHideInput(true);
            } else {
              setHideInput(false);
            }
          }
        });
    }
  }, [channel]);

  const navigateToOrders = () => {
    navigate(`/admin/home`);
  };
  return (
    <LinearGradient
      colors={['#21222b', '#000000']}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        flex: 1,
      }}
    >
      {!(isPreviewImageModalActive || isImagesModalActive) && (
        <ChatHeader
          title={channel?.channelName ?? 'Unknown'}
          membersCount={
            (typeof membersCountChannel === 'object'
              ? membersCountChannel?.count
              : membersCountChannel) ?? 0
          }
          goBack={() => {
            navigation.navigate(
              //@ts-ignore
              SELLER_NATIVE_APP_ROUTES.BOTTOMNAVIGATIONSTACK,
              {
                screen: SELLER_NATIVE_APP_ROUTES.MY_CHANNEL_SCREEN,
              }
            );
          }}
          channelID={channel?.id}
          isOrder={channel?.appId === 'ORDAPP01' ? true : false}
          isClaim={channel?.appId === 'CLMAPP01'}
          avatar={channel?.avatar}
          id={channel?.id}
          accessType={channel?.accessType}
          appId={channel?.appId}
          openEvents={() => {
            //onShowEvents
            //TO-DonkTo(
            //   `/admin/communication/channels/details?channelID=${channel.id}`
            // );
          }}
          navigateToChannelDetailsScreen={() => {
            if (!isWeb()) {
              //@ts-ignore
              navigation.navigate(SELLER_NATIVE_APP_ROUTES.CHANNELSSTACK, {
                screen: SELLER_NATIVE_APP_ROUTES.CHANNEL_DETAILS_SCREEN,
                params: {
                  channelId: channel?.id,
                },
              });
            } else {
              console.log('in else condition');
              // linkTo(
              //   `/admin/communication/channels/details?channelID=${channel.id}`
              // );
              //@ts-ignore
              // navigation.navigate('principal', {
              //   screen: 'claims',
              //   params: {
              //     channelID: channel?.id,
              //   },
              // });
              // navigate(`/admin/principal/orders`);
              navigate(`/admin/home`);
            }
          }}
          navigateToOrders={navigateToOrders}
          navigateToClaims={() => navigate(`/admin/home`)}
        />
      )}
      {isLoading ? (
        <View
          style={[
            {
              alignItems: 'center',
              justifyContent: 'center',
              borderColor: '#9295a5',
              flex: 1,
            },
          ]}
        >
          <ActivityIndicator size={50} color="#9295A5" />
        </View>
      ) : (
        <Conversation
          messages={messages}
          user={user}
          channelItem={channel}
          addChannelMessages={addChannelMessages}
          handleSelectedMessage={handleSelectedMessage}
          selectedMessage={selectedMessage}
          handleReply={handleReply}
          replyingFor={replyingFor}
          onShowPreviewImage={onShowPreviewImage}
          isPreviewImageModalActive={isPreviewImageModalActive}
          resetReplyingFor={resetReplyingFor}
          loadEarlierMessages={() => {
            getMessagesFromPubnub(channel);
          }}
          showLoadEarlier={!dontShowLoadEarlier[channelID]}
          isModalImage={isImagesModalActive}
          setIsImagesModalActive={setIsImagesModalActive}
          setIsDocumentModalActive={setIsDocumentModalActive}
          onShowPreviewDocuments={onShowPreviewDocuments}
          isPreviewDocuments={isDocumentModalActive}
          onShowOverlay={onShowOverlay}
          isLoadingEarlier={isLoadingEarlier[channelID] || false}
          openForwardModal={() => {
            //openForwardModal
            //TO-DO
          }}
          modeType={modeType}
          threadsData={threadsData}
          hideInput={hideInput}
        />
      )}
    </LinearGradient>
  );
};
