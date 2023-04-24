//@ts-nocheck
import React, { useState, useEffect } from 'react';
import { Dimensions, InteractionManager, BackHandler } from 'react-native';
import _isEmpty from 'lodash/isEmpty';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  useIsFocused,
  useLinkTo,
  useNavigation,
  useRoute,
} from '@react-navigation/native';

// removed seller store

// import {
//   channelsOperations,
//   messagesOperations,
//   userOperations,
//   sessionOperations,
//   threadOperations,
// } from '@zonofi/seller-store';
import LinearGradient from 'react-native-linear-gradient';
import { bindActionCreators } from 'redux';
import { connect } from 'react-redux';
import Conversation from './Conversation';
import ChatHeader from './ChatHeader';

import {
  pubnub,
  isWeb,
  PubNubHistoryManager,
  NavigationService,
  RouteName,
  ThreadTypesEnum,
} from '@zonofi/seller-helpers';

const ChatsContainer = (props) => {
  // console.log('props in chat', props);
  // const route = useRoute();
  // const linkTo = useLinkTo();
  // const navigation = useNavigation();
  // const isFocused = useIsFocused();
  // const channelID = props.channelID ?? route?.params?.channelID ?? '';
  // const [selectedMessage, setSelectedMessage] = useState({});
  // const [replyingFor, setReplyingFor] = useState({});
  // const [dontShowLoadEarlier, setDontShowLoadEarlier] = useState({});
  // const [lastMsgFetchedTimetoken, setLastMsgFetchedTimetoken] = useState({});
  // const [isLoadingEarlier, setIsLoadingEarlier] = useState({});
  // const [isImagesModalActive, setIsImagesModalActive] = useState(false);
  // const [isDocumentModalActive, setIsDocumentModalActive] = useState(false);
  // const [isPreviewImageModalActive, setIsPreviewImageModalActive] =
  //   useState(false);
  // const [hideInput, setHideInput] = useState(false);
  // const [modeType, setModeType] = useState('');
  // const MESSAGE_COUNT = 20;

  // // console.log('route in app', route, channelID, props);

  // const getMessagesFromPubnub = async () => {
  //   setIsLoadingEarlier({ ...isLoadingEarlier, [channelID]: true });
  //   // console.log('in getting Messages from pubnub', isLoadingEarlier);
  //   let channelDetails = props.channel;
  //   let subscriptionDate;
  //   let unSubscriptionDate;

  //   channelDetails &&
  //     channelDetails.members &&
  //     channelDetails.members.map((el) => {
  //       if (el.user.id === props.user.id) {
  //         subscriptionDate = Date.parse(el.subscriptionDate);
  //         unSubscriptionDate = Date.parse(el.unSubscriptionDate);
  //       }
  //     });

  //   const payload = {
  //     channels: [channelID],
  //     count: MESSAGE_COUNT,
  //   };

  //   //// to set Start.
  //   if (!lastMsgFetchedTimetoken[channelID] && unSubscriptionDate) {
  //     payload.start = unSubscriptionDate;
  //   }

  //   // to set a end.
  //   if (subscriptionDate) {
  //     payload.end = subscriptionDate;
  //   }

  //   if (lastMsgFetchedTimetoken[channelID] > subscriptionDate) {
  //     payload.start = lastMsgFetchedTimetoken[channelID];
  //   }
  //   let messageMapOBj = {};

  //   // console.log('payload', payload);
  //   await pubnub.fetchMessages(payload, async (status, response) => {
  //     setIsLoadingEarlier({ ...isLoadingEarlier, [channelID]: false });

  //     // console.log('status - response', status, response);
  //     if (
  //       ['PNNetworkIssuesCategory', 'PNTimeoutCategory'].includes(
  //         status.category
  //       ) ||
  //       status.error
  //     ) {
  //     }
  //     if (response && !_isEmpty(response.channels)) {
  //       let messages = response.channels[channelID];
  //       if (channelID === '408e4120-8352-4366-a40f-f66aedce9b61') {
  //         // console.log('Claim channel123456', messages);
  //       }
  //       // console.log('messages', messages);
  //       let lastMsgTimetoken = lastMsgFetchedTimetoken;
  //       for (let i = 0; i < messages.length; i++) {
  //         const timetoken = messages[i].timetoken;
  //         let pMessage = { ...messages[i].message };
  //         // console.log('in history loop', pMessage, messages[i].timetoken);

  //         pMessage.channelName = channelID;

  //         if (
  //           pMessage?.entity?.oldMsgId &&
  //           pMessage?.entity?.data?.channelType !== ThreadTypesEnum.Thread
  //         ) {
  //           pMessage.entity = {
  //             ...pMessage.entity,
  //             data: {
  //               ...pMessage.entity.data,
  //               threadId: pMessage.entity.threadId,
  //             },
  //             threadId: pMessage.entity.threadId,
  //             _id: pMessage.entity.oldMsgId,
  //           };
  //         }

  //         if (pMessage.entity) {
  //           if (pMessage.data?.channelType === ThreadTypesEnum.Thread) {
  //             pMessage = {
  //               ...pMessage,
  //               entity: {
  //                 ...pMessage.entity,
  //                 channelID: pMessage.channelID,
  //                 channelType: pMessage.data?.channelType,
  //               },
  //             };
  //           }
  //           let msg = {};
  //           pMessage.timetoken = timetoken;
  //           if (!lastMsgTimetoken || timetoken < lastMsgTimetoken) {
  //             // console.log('check token', timetoken);
  //             lastMsgTimetoken = timetoken;
  //           }
  //           if (
  //             typeof pMessage.entity === 'string' ||
  //             pMessage.entity instanceof String
  //           ) {
  //             msg = JSON.parse(pMessage.entity);
  //           } else {
  //             msg = pMessage.entity;
  //           }
  //           pMessage.entity = msg;
  //           // this.messages.push(pMessage);
  //         }
  //         // console.log('in history', pMessage.entity, timetoken);
  //         let _idMessage = pMessage?.entity?._id;
  //         messageMapOBj[_idMessage] = pMessage;
  //       }
  //       setLastMsgFetchedTimetoken({
  //         ...lastMsgFetchedTimetoken,
  //         [channelID]: lastMsgTimetoken,
  //       });
  //       // console.log(
  //       //   'msgLentg',
  //       //   messages.length,
  //       //   MESSAGE_COUNT,
  //       //   dontShowLoadEarlier[channelID],
  //       // );
  //       if (messages.length < MESSAGE_COUNT) {
  //         setDontShowLoadEarlier({ ...dontShowLoadEarlier, [channelID]: true });
  //       }
  //     } else {
  //       setDontShowLoadEarlier({ ...dontShowLoadEarlier, [channelID]: true });
  //     }

  //     // console.log('messages list', lastMsgFetchedTimetoken);
  //     const propertyValues = Object.values(messageMapOBj);
  //     let messageMap = {
  //       channelName: propertyValues,
  //     };

  //     const pubNubHistoryManager = new PubNubHistoryManager(
  //       messageMap.channelName,
  //       props.user.id
  //     );
  //     pubNubHistoryManager.execute();
  //   });
  // };

  // const hardwareBackPress = () => {
  //   if (
  //     isImagesModalActive ||
  //     isPreviewImageModalActive ||
  //     isDocumentModalActive
  //   ) {
  //     setIsImagesModalActive(false);
  //     setIsPreviewImageModalActive(false);
  //     setIsDocumentModalActive(false);
  //   } else {
  //     navigation.goBack();
  //   }
  //   return true;
  // };

  // useEffect(() => {
  //   BackHandler.addEventListener('hardwareBackPress', hardwareBackPress);
  //   return () => {
  //     BackHandler.removeEventListener('hardwareBackPress', hardwareBackPress);
  //   };
  // }, [isImagesModalActive, isPreviewImageModalActive, isDocumentModalActive]);

  // useEffect(() => {
  //   InteractionManager.runAfterInteractions(() => {
  //     const { channel } = props;
  //     // console.log('channel in mount chats234', channel);
  //     if (!_isEmpty(channel)) {
  //       getMessagesFromPubnub();
  //     }
  //   });
  //   setIsImagesModalActive(false);
  //   setIsPreviewImageModalActive(false);
  //   setIsDocumentModalActive(false);
  // }, [channelID]);

  // useEffect(() => {
  //   buildLocalStorage();
  // }, [isFocused]);

  // const buildLocalStorage = async () => {
  //   let type = await AsyncStorage.getItem('modeType');
  //   // // console.log('7587587575', type);
  //   setModeType(type);
  // };

  // useEffect(() => {
  //   InteractionManager.runAfterInteractions(() => {
  //     const { channel } = props;
  //     // console.log('channel in mount chats', channel);

  //     if (!channel) {
  //       alert('Problem loading chats! Please try again.');
  //       // navigation.navigate('Chats');
  //     } else {
  //       const { name: routeName, params } =
  //         NavigationService?.getCurrentRoute();

  //       const paramsChannelID =
  //         channel.channelType === ThreadTypesEnum.Thread
  //           ? params?.threadChannelID
  //           : params?.channelID;
  //       // console.log('clear count', routeName, params);
  //       /*
  //      channels - (web)
  //      chat- (mobile)
  //      */
  //       if (routeName) {
  //         if (
  //           [
  //             'channels',
  //             'Channels',
  //             'chat',
  //             'Chat',
  //             'threads',
  //             'ThreadsChat',
  //           ].includes(routeName) &&
  //           paramsChannelID === channel.id
  //         ) {
  //           // console.log('before clearing count', channelID);
  //           props.resetMessageCount({ channelID: channel.id });
  //         }
  //       }
  //     }
  //   });
  // }, [channelID, props.channel.unreadMessageCount]);

  // const { width, height } = Dimensions.get('window');
  // // console.log('dim', width, height);
  // let isIpad = false;
  // if (width < 1024) {
  //   isIpad = true;
  // }
  // const {
  //   channel,
  //   user,
  //   addChannelMessages,
  //   deleteChannelMessagesFromUI,
  //   threadsData,
  // } = props;

  // // console.log('messages3432423', channel);

  // let headerCount = channel?.membersCount?.count ?? channel?.membersCount;
  // let membersCountChannel = channel?.accessType === 'PVT' ? headerCount : 0;
  // const handleSelectedMessage = (msg) => {
  //   setSelectedMessage(msg);
  // };
  // const handleReply = (msg) => {
  //   // console.log('handleReply', msg);
  //   if (msg) {
  //     setReplyingFor(msg);
  //   }
  // };

  // const resetReplyingFor = () => {
  //   setReplyingFor({});
  // };

  // const onShowOverlay = (bool) => {
  //   setIsImagesModalActive(bool);
  // };

  // const onShowPreviewImage = (bool) => {
  //   setIsPreviewImageModalActive(bool);
  // };

  // const onShowPreviewDocuments = (bool) => {
  //   // console.log('onShowPreviewDocuments', bool);
  //   setIsDocumentModalActive(bool);
  // };

  // ///// Logic for keyBoard disable state
  // useEffect(() => {
  //   if (props.channel.accessType === 'ALL') {
  //     setHideInput(false);
  //   } else {
  //     props.channel &&
  //       props.channel.members &&
  //       props.channel.members.map((el) => {
  //         if (props.user.id === el.user.id) {
  //           if (el.isRemoved === true || el.hasLeft === true) {
  //             setHideInput(true);
  //           } else {
  //             setHideInput(false);
  //           }
  //         }
  //       });
  //   }
  // }, [props.channel]);

  return (
    <LinearGradient
      colors={['#21222b', '#000000']}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        flex: 1,
      }}
    >
      {/* {!(isPreviewImageModalActive || isImagesModalActive) && (
        <ChatHeader
          title={channel?.channelName ?? 'Unknown'}
          membersCount={membersCountChannel ?? 0}
          goBack={() => {
            if (isImagesModalActive) {
              setIsImagesModalActive(false);
            } else {
              navigation.goBack();
            }
          }}
          isOrder={channel?.appId === 'ORDAPP01' ? true : false}
          isClaim={channel?.appId === 'CLMAPP01'}
          avatar={channel?.avatar}
          id={channel?.id}
          accessType={channel?.accessType}
          appId={channel?.appId}
          openEvents={props.onShowEvents}
          navigateToChannelDetailsScreen={() => {
            if (!isWeb()) {
              linkTo(
                `/admin/${
                  props.isThreadChannel ? 'threads' : 'channels'
                }/channelDetails?${
                  props.isThreadChannel ? 'threadChannelID' : 'channelID'
                }=${channel.id}`
              );
            } else {
              linkTo(
                `/admin/${
                  props.isThreadChannel ? 'threads' : 'channels'
                }/chat/details?${
                  props.isThreadChannel ? 'threadChannelID' : 'channelID'
                }=${channel.id}`
              );
            }
          }}
        />
      )}
      <Conversation
        messages={props.messages}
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
        deleteChannelMessagesFromUI={deleteChannelMessagesFromUI}
        loadEarlierMessages={() => getMessagesFromPubnub()}
        showLoadEarlier={!dontShowLoadEarlier[channelID]}
        isModalImage={isImagesModalActive}
        setIsImagesModalActive={setIsImagesModalActive}
        setIsDocumentModalActive={setIsDocumentModalActive}
        onShowPreviewDocuments={onShowPreviewDocuments}
        isPreviewDocuments={isDocumentModalActive}
        onShowOverlay={onShowOverlay}
        isLoadingEarlier={isLoadingEarlier[channelID] || false}
        openForwardModal={props.openForwardModal}
        modeType={modeType}
        threadsData={threadsData}
        hideInput={hideInput}
      /> */}
    </LinearGradient>
  );
};

// const mapStateToProps = ({ channelsData }, props) => {
  // // console.log('prp', props?.route?.name);
  // const channelID = props.channelID ?? '';

  // if (
  //   props.isThreadChannel ||
  //   props?.route?.name == RouteName.Threads ||
  //   props?.route.name == RouteName.ThreadDetails ||
  //   props?.route.name == RouteName.ThreadsChat
  // ) {
  //   const thread = threadOperations.getThreadsById(channelID) || {};

  //   const channel = {
  //     ...thread,
  //     channelName: thread?.channelName,
  //     latestMessageId: thread?.latestMessageId,
  //     latestMessageTime: thread?.latestMessageTime,
  //     latestSentMessageTime: thread?.latestSentMessageTime,
  //     membersCount: thread?.membersCount?.count,
  //     textMessage: thread?.textMessage,
  //   };
  //   return {
  //     messages: messagesOperations
  //       .getMessagesByChannelID(channel.id)
  //       .map((message) => {
  //         return {
  //           ...message,
  //           user: { ...message?.user, _id: message?.user?.id },
  //         };
  //       }),
  //     channel,
  //     user: userOperations.getUser(),
  //     threadsData: threadOperations.getAllThreads(),
  //   };
  // } else {
  //   const channel =
  //     channelsOperations.getChannelById(channelID, channelsData.channels) || {};
  //   const m = messagesOperations.getMessagesByChannelID(channel.id);
  //   const messages = messagesOperations
  //     .getMessagesByChannelID(channel.id)
  //     .map((message) => {
  //       return {
  //         ...message,
  //         user: { ...message?.user, _id: message?.user?.id },
  //       };
  //     });
  //   console.log('Messages :-', m, channel.id, messages);

  //   return {
  //     messages: messagesOperations
  //       .getMessagesByChannelID(channel.id)
  //       .map((message) => {
  //         return {
  //           ...message,
  //           user: { ...message?.user, _id: message?.user?.id },
  //         };
  //       }),
  //     channel,
  //     user: userOperations.getUser(),
  //     threadsData: threadOperations.getAllThreads(),
  //   };
  // }
// };

function mapDispatchToProps(dispatch) {
  // return bindActionCreators(
  //   {
  //     addChannelMessages: messagesOperations.addChannelMessages,
  //     deleteChannelMessagesFromUI:
  //       messagesOperations.deleteChannelMessagesFromUI,
  //     resetMessageCount: messagesOperations.resetMessageCount,
  //     openForwardModal: sessionOperations.writeSessionData,
  //   },
  //   dispatch
  // );
}

export default connect(null, mapDispatchToProps)(ChatsContainer);
