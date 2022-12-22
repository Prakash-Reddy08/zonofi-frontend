//@ts-nocheck
import React, { useState, useEffect } from 'react';
import { Dimensions, InteractionManager, BackHandler } from 'react-native';
import _isEmpty from 'lodash/isEmpty';

import {
  channelsOperations,
  messagesOperations,
  userOperations,
  sessionOperations,
  threadOperations,
} from '@zonofi/seller-store';
import LinearGradient from 'react-native-linear-gradient';
import { bindActionCreators } from 'redux';
import { connect } from 'react-redux';
// import Conversation from './Conversation';
// import ChatHeader from './ChatHeader';

// import {
//   pubnub,
//   isWeb,
//   PubNubHistoryManager,
//   NavigationService,
//   RouteName,
//   ThreadTypesEnum,
// } from '@zonofi/seller-helpers';
import {
  useIsFocused,
  useLinkTo,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
// import { ChatHeader } from '@zonofi/seller-chats-stack';

import {
  addChannelMessages,
  deleteChannelMessagesFromUI,
  dispatch,
  getChannelById,
  getMessagesByFilteringChannelId,
  getUserData,
  updateChannel,
  useLazyGetChannelMembersQuery,
  // sampleThreadsData,
} from '@zonofi/seller-rtk-store';
import { isWeb, ThreadTypesEnum } from '@zonofi/shared';
import { useAppSelector, usePubNubService } from '@zonofi/seller-utilities';
import _ from 'lodash';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Conversation, ChatHeader } from '@zonofi/seller-chats-stack';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/shared';
import { store as rtkStore } from '@zonofi/seller-rtk-store';

const ChatsContainer = (props) => {
  const route = useRoute();
  const linkTo = useLinkTo();
  const navigation = useNavigation();
  const isFocused = useIsFocused();
  const channelID = route?.params?.channelID ?? '';
  const channel = getChannelById(channelID, rtkStore.getState());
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
    InteractionManager.runAfterInteractions(() => {
      // console.log('channel in mount chats234', channel);
      if (!_.isEmpty(channel)) {
        getHistoryMessages(channel);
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
            navigation.goBack();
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
            //TO-Do
          }}
          navigateToChannelDetailsScreen={() => {
            //@ts-ignore
            navigation.navigate(SELLER_NATIVE_APP_ROUTES.CHANNELSSTACK, {
              screen: SELLER_NATIVE_APP_ROUTES.CHANNEL_DETAILS_SCREEN,
              params: {
                channelId: channel?.id,
              },
            });
          }}
        />
      )}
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
          getHistoryMessages(channel);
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
    </LinearGradient>
  );
};

// const mapStateToProps = ({ channelsData }, props) => {
//   // console.log('prp', props?.route?.name);
//   const channelID = props.channelID ?? '';

//   if (
//     props.isThreadChannel ||
//     props?.route?.name == RouteName.Threads ||
//     props?.route.name == RouteName.ThreadDetails ||
//     props?.route.name == RouteName.ThreadsChat
//   ) {
//     const thread = threadOperations.getThreadsById(channelID) || {};

//     const channel = {
//       ...thread,
//       channelName: thread?.channelName,
//       latestMessageId: thread?.latestMessageId,
//       latestMessageTime: thread?.latestMessageTime,
//       latestSentMessageTime: thread?.latestSentMessageTime,
//       membersCount: thread?.membersCount?.count,
//       textMessage: thread?.textMessage,
//     };
//     return {
//       messages: messagesOperations
//         .getMessagesByChannelID(channel.id)
//         .map((message) => {
//           return {
//             ...message,
//             user: { ...message?.user, _id: message?.user?.id },
//           };
//         }),
//       channel,
//       user: userOperations.getUser(),
//       threadsData: threadOperations.getAllThreads(),
//     };
//   } else {
//     const channel =
//       channelsOperations.getChannelById(channelID, channelsData.channels) || {};
//     const m = messagesOperations.getMessagesByChannelID(channel.id);
//     const messages = messagesOperations
//       .getMessagesByChannelID(channel.id)
//       .map((message) => {
//         return {
//           ...message,
//           user: { ...message?.user, _id: message?.user?.id },
//         };
//       });
//     console.log('Messages :-', m, channel.id, messages);

//     return {
//       messages: messagesOperations
//         .getMessagesByChannelID(channel.id)
//         .map((message) => {
//           return {
//             ...message,
//             user: { ...message?.user, _id: message?.user?.id },
//           };
//         }),
//       channel,
//       user: userOperations.getUser(),
//       threadsData: threadOperations.getAllThreads(),
//     };
//   }
// };

// function mapDispatchToProps(dispatch) {
//   return bindActionCreators(
//     {
//       addChannelMessages: messagesOperations.addChannelMessages,
//       deleteChannelMessagesFromUI:
//         messagesOperations.deleteChannelMessagesFromUI,
//       resetMessageCount: messagesOperations.resetMessageCount,
//       openForwardModal: sessionOperations.writeSessionData,
//     },
//     dispatch
//   );
// }

export default ChatsContainer;
