import React, { useState, useEffect } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import {
  dispatch,
  getChannelById,
  getUserData,
  updateChannel,
  useLazyGetChannelMembersQuery,
} from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import {
  BackHandler,
  InteractionManager,
} from 'react-native';
import _ from 'lodash';
import { Conversation } from '../chat-conversation/ChatConversation';

import ChatHeader from '../chat-header/ChatHeader';

interface ChatContainerProps {
  setForwardModal: any;
  setOpenDetails: (state: boolean) => void;
  navigate?: () => void;
  channelID: string;
  navigateToChannelDetailsScreen: () => void;
}
export const ChatContainer: React.FC<ChatContainerProps> = ({
  setForwardModal,
  setOpenDetails,
  navigateToChannelDetailsScreen,
  channelID,
}) => {
  const channel = getChannelById(channelID);
  const user = useAppSelector(getUserData);

  const threadsData = [];
  const [replyingFor, setReplyingFor] = useState({});

  const [isImagesModalActive, setIsImagesModalActive] = useState(false);
  const [isDocumentModalActive, setIsDocumentModalActive] = useState(false);
  const [isPreviewImageModalActive, setIsPreviewImageModalActive] =
    useState(false);
  const [modeType, setModeType] = useState('');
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
      //TO-DO
      //GO-BACK
      //   navigation.goBack();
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
    setIsImagesModalActive(false);
    setIsPreviewImageModalActive(false);
    setIsDocumentModalActive(false);
    fetchChannelMembers({
      id: channelID,
    });
  }, [channelID]);

  useEffect(() => {
    InteractionManager.runAfterInteractions(() => {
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

  const headerCount = channel?.membersCount ?? channel?.membersCount;
  const membersCountChannel: any =
    channel?.accessType === 'PVT' ? headerCount : 0;

  const handleReply = (msg) => {
    if (msg) {
      setReplyingFor(msg);
    }
  };

  const resetReplyingFor = () => {
    setReplyingFor({});
  };

  const onShowOverlay = (bool: boolean) => {
    setIsImagesModalActive(bool);
  };

  const onShowPreviewImage = (bool) => {
    setIsPreviewImageModalActive(bool);
  };

  const onShowPreviewDocuments = (bool) => {
    // console.log('onShowPreviewDocuments', bool);
    setIsDocumentModalActive(bool);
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
            //TO-DO
            // navigation.navigate(
            //   //@ts-ignore
            //   SELLER_NATIVE_APP_ROUTES.BOTTOMNAVIGATIONSTACK,
            //   {
            //     screen: SELLER_NATIVE_APP_ROUTES.MY_CHANNEL_SCREEN,
            //   }
            // );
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
            navigateToChannelDetailsScreen();
            setOpenDetails(true);
          }}
        />
      )}
      {channel && (
        <Conversation
          user={user}
          channelItem={channel}
          handleReply={handleReply}
          replyingFor={replyingFor}
          onShowPreviewImage={onShowPreviewImage}
          isPreviewImageModalActive={isPreviewImageModalActive}
          resetReplyingFor={resetReplyingFor}
          isModalImage={isImagesModalActive}
          setIsImagesModalActive={setIsImagesModalActive}
          setIsDocumentModalActive={setIsDocumentModalActive}
          onShowPreviewDocuments={onShowPreviewDocuments}
          isPreviewDocuments={isDocumentModalActive}
          onShowOverlay={onShowOverlay}
          openForwardModal={() => {
            //openForwardModal
            //TO-DO
          }}
          modeType={modeType}
          threadsData={threadsData}
          setForwardModal={setForwardModal}
        />
      )}
    </LinearGradient>
  );
};
