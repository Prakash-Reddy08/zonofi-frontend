import React, { useEffect, useRef, useState } from 'react';
import {
  BackHandler,
  Keyboard,
  Linking,
  Platform,
  ScrollView,
  View,
} from 'react-native';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  ConversationData,
  dispatch,
  updateAlreadyAssignedMembers,
} from '@zonofi/seller-rtk-store';
import {
  colors,
  ScreenWrapper,
  ThreadsStackNavProps,
  TopHeader,
  AssignTeamMembersModal,
  CurrentConversationCard,
  ConversationInfoModal,
  ConversationMessageList,
  globalStyles,
  Text,
  MessageInputBar,
  Strings,
  ZONOAPPROUTES,
  useConversationDetails,
  TouchableEvent,
} from '@zonofi/zono-app';
import Icon from 'react-native-easy-icon';
import { isEmpty } from 'lodash';

export const ConversationDetailsScreen: React.FC<
  ThreadsStackNavProps<'ConversationDetailsScreen'>
> = ({ navigation, route }) => {
  const { conversationId = '', isNotification = false } = route?.params;
  const assignMembersModalRef = useRef<BottomSheetModal>(null);
  const conversationInfoModalRef = useRef<BottomSheetModal>(null);
  const [keyboardHeight, setKeyboardHeight] = useState(0);

  const {
    currentConversation,
    messagesState,
    messageInput,
    setMessageInput,
    sendLoader,
    onSendMessagePress,
    listLoading,
    handleSortOrderChange,
    sortOrder,
  } = useConversationDetails(conversationId, isNotification);

  const {
    customerName = '',
    customerPhone = '',
    metadata: { assignedTo = [] } = {},
  } = currentConversation ?? {};

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      handleGoBack
    );

    return () => backHandler.remove();
  }, []);

  useEffect(() => {
    const showSub = Keyboard.addListener('keyboardDidShow', (e) => {
      setKeyboardHeight(e.endCoordinates.height);
    });
    const hideSub = Keyboard.addListener('keyboardDidHide', () => {
      setKeyboardHeight(0);
    });

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  const handleGoBack = () => {
    // @ts-ignore
    navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK, {
      screen: ZONOAPPROUTES.THREAD_SCREEN,
    });
    return true;
  };

  return (
    <ScreenWrapper
      containerStyle={{ backgroundColor: colors['lightTheme'].cloudedPearl }}
      backgroundColor={colors['lightTheme'].white}
    >
      <TopHeader
        headerText={customerName}
        onGoBack={handleGoBack}
        onClikInfoIcon={() => conversationInfoModalRef.current?.present()}
        onshowCallClick={() => {
          Linking.openURL(`tel:${customerPhone?.slice(3) || ''}`);
        }}
        onWhatsAppClick={() => {
          Linking.openURL(
            `whatsapp://send?phone=${customerPhone?.slice(1) || ''}`
          );
        }}
        showActionsStyle={{ gap: 0 }}
        titleTruncateLength={35}
      />

      {currentConversation && (
        <CurrentConversationCard
          conversation={currentConversation}
          onAssignMemberPress={() => {
            dispatch(updateAlreadyAssignedMembers(assignedTo));
            assignMembersModalRef.current?.present();
          }}
        />
      )}

      <View style={[globalStyles.flex1, globalStyles.pT14, globalStyles.pH12]}>
        <View
          style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mB16]}
        >
          <Text
            style={[
              globalStyles.ttHovesDemiBold16,
              { color: colors['lightTheme'].jetBlack },
            ]}
          >
            {Strings.COMMENTS}
          </Text>

          <TouchableEvent
            onPress={handleSortOrderChange}
            style={[globalStyles.flexRowAlCenter, globalStyles.gap4]}
          >
            <Text
              style={[
                globalStyles.ttHovesDemiBold14,
                { color: colors['lightTheme'].jetBlack },
              ]}
            >
              {sortOrder === 'latest' ? Strings.LATEST_FIRST : 'Oldest First'}
            </Text>
            <Icon
              type={'feather'}
              name={sortOrder === 'latest' ? 'arrow-up' : 'arrow-down'}
              color={colors['lightTheme'].jetBlack}
              size={17}
            />
          </TouchableEvent>
        </View>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[globalStyles.pB80]}
        >
          <ConversationMessageList
            messages={messagesState}
            loading={listLoading}
          />
        </ScrollView>
      </View>
      {Platform.OS === 'android' && Platform.Version > 34 ? (
        <View
          style={[
            globalStyles.posAbsolute,
            globalStyles.posLeft0,
            globalStyles.posRight0,
            {
              bottom: keyboardHeight,
              backgroundColor: colors['lightTheme'].white,
            },
          ]}
        >
          <MessageInputBar
            value={messageInput}
            onChangeText={(item) => setMessageInput(item)}
            onSend={onSendMessagePress}
            sendLoader={sendLoader}
            sendDisable={sendLoader || isEmpty(messageInput)}
          />
        </View>
      ) : (
        <MessageInputBar
          value={messageInput}
          onChangeText={(item) => setMessageInput(item)}
          onSend={onSendMessagePress}
          sendLoader={sendLoader}
          sendDisable={sendLoader || isEmpty(messageInput)}
        />
      )}

      <AssignTeamMembersModal
        ref={assignMembersModalRef}
        onClose={() => {
          assignMembersModalRef?.current?.dismiss();
        }}
        id={conversationId}
        name={customerName}
      />

      <ConversationInfoModal
        ref={conversationInfoModalRef}
        handleClose={() => conversationInfoModalRef.current?.dismiss()}
        conversation={currentConversation as ConversationData}
      />
    </ScreenWrapper>
  );
};
