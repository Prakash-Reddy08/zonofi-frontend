import React, { useState, useEffect } from 'react';
import { useIsFocused, useLinkTo } from '@react-navigation/native';

import LinearGradient from 'react-native-linear-gradient';
// import { ChatHeader } from '@zonofi/seller-chats-stack';

import { ChannelsStackNavProps } from '../../../navigation/stack-param-list';
import {
  addChannelMessages,
  deleteChannelMessagesFromUI,
  getChannelById,
  getMessagesByChannelID,
  getMessagesByFilteringChannelId,
  getUserData,
  MessageModel,
  // getChannelById,
  // getMessagesByChannelID,
  // getUserData,
  // MessageModel,
  resetMessageCount,
  // sampleThreadsData,
} from '@zonofi/seller-rtk-store';
import { isWeb, ThreadTypesEnum } from '@zonofi/shared';
import { useAppSelector, usePubNubService } from '@zonofi/seller-utilities';
import { BackHandler, Dimensions, InteractionManager } from 'react-native';
import _ from 'lodash';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Conversation } from '@zonofi/seller-chats-stack';

export const ChatBoxScreen: React.FC<
  ChannelsStackNavProps<'ChatBoxScreen'>
> = ({ navigation, route }) => {
  //   const route = useRoute();
  const linkTo = useLinkTo();
  //   const navigation = useNavigation();
  const isFocused = useIsFocused();
  const channelID = route?.params?.channelId ?? '';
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
    return messagess.map((message: MessageModel) => {
      return {
        ...message,
        user: { ...message?.user, _id: message?.user?.id },
      };
    });
  });
  console.log(messages, 'MESS123');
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
  }, [channelID]);

  useEffect(() => {
    buildLocalStorage();
  }, [isFocused]);

  const buildLocalStorage = async () => {
    let type = await AsyncStorage.getItem('modeType');
    // // console.log('7587587575', type);
    setModeType(type);
  };

  useEffect(() => {
    InteractionManager.runAfterInteractions(() => {
      // console.log('channel in mount chats', channel);

      if (!channel) {
        alert('Problem loading chats! Please try again.');
        // navigation.navigate('Chats');
      } else {
        // const { name: routeName, params } =  NavigationService?.getCurrentRoute();
        // const paramsChannelID = channel.channelType === ThreadTypesEnum.Thread
        //     ? params?.threadChannelID
        //     : params?.channelID;
        // console.log('clear count', routeName, params);
        /*
         channels - (web)
         chat- (mobile)
         */
        // if (routeName) {
        //   if (
        //     [
        //       'channels',
        //       'Channels',
        //       'chat',
        //       'Chat',
        //       'threads',
        //       'ThreadsChat',
        //     ].includes(routeName) &&
        //     paramsChannelID === channel.id
        //   ) {
        //     // console.log('before clearing count', channelID);
        //     resetMessageCount({ channelID: channel.id });
        //   }
        // }
      }
    });
  }, [channelID, channel.unreadMessageCount]);

  const { width, height } = Dimensions.get('window');
  // console.log('dim', width, height);
  let isIpad = false;
  if (width < 1024) {
    isIpad = true;
  }
  //   const {
  //     channel,
  //     user,
  //     addChannelMessages,
  //     deleteChannelMessagesFromUI,
  //     threadsData,
  //   } = props;

  // console.log('messages3432423', channel);

  let headerCount = channel?.membersCount ?? channel?.membersCount;
  let membersCountChannel = channel?.accessType === 'PVT' ? headerCount : 0;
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

  const onShowOverlay = (bool) => {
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
    if (channel.accessType === 'ALL') {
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
          openEvents={() => {
            //onShowEvents
            //TO-Do
          }}
          navigateToChannelDetailsScreen={() => {
            if (!isWeb()) {
              linkTo(
                `/admin/${false ? 'threads' : 'channels'}/channelDetails?${
                  false ? 'threadChannelID' : 'channelID'
                }=${channel.id}`
              );
            } else {
              linkTo(
                `/admin/${false ? 'threads' : 'channels'}/chat/details?${
                  false ? 'threadChannelID' : 'channelID'
                }=${channel.id}`
              );
            }
          }}
        />
      )} */}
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
        deleteChannelMessagesFromUI={deleteChannelMessagesFromUI}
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
