import React, { useEffect, useRef, useState } from 'react';
import {
  BackHandler,
  Linking,
  Platform,
  RefreshControl,
  ScrollView,
  View,
} from 'react-native';
import {
  ConversationData,
  dispatch,
  ErrorVariants,
  getWorkspaceId,
  showToast,
  updateAlreadyAssignedMembers,
  updateCurrentConversation,
  useAppSelector,
  useUpdateConversationTagsMutation,
} from '@zonofi/seller-rtk-store';
import {
  colors,
  ScreenWrapper,
  ThreadsStackNavProps,
  TopHeader,
  CurrentConversationCard,
  ConversationMessageList,
  globalStyles,
  Text,
  MessageInputBar,
  Strings,
  ZONOAPPROUTES,
  useConversationDetails,
  TouchableEvent,
  ConversationDetailsModalGroup,
  ConversationDetailsModalRef,
} from '@zonofi/zono-app';
import Icon from 'react-native-easy-icon';
import { isEmpty } from 'lodash';

export const ConversationDetailsScreen: React.FC<
  ThreadsStackNavProps<'ConversationDetailsScreen'>
> = ({ navigation, route }) => {
  const { conversationId = '', isNotification = false } = route?.params;
  const workspaceId = useAppSelector(getWorkspaceId);
  const ref = useRef<ConversationDetailsModalRef>(null);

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
    channelId,
    keyboardHeight,
    onRefresh,
    refreshing,
  } = useConversationDetails(conversationId, isNotification);

  const {
    customerName = '',
    customerPhone = '',
    metadata: { assignedTo = [], tags = [] } = {},
  } = currentConversation ?? {};

  const [updateConversationTagsAPI, updateConversationTagsAPIResponse] =
    useUpdateConversationTagsMutation();
  const [tagActionType, setTagActionType] = useState<'' | 'create' | 'remove'>(
    ''
  );

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      handleGoBack
    );

    return () => backHandler.remove();
  }, []);

  const handleGoBack = () => {
    // @ts-ignore
    navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK, {
      screen: ZONOAPPROUTES.THREAD_SCREEN,
    });
    return true;
  };

  const onCreateNewTagPress = (tagName: string) => {
    setTagActionType('create');
    updateConversationTagsAPI({
      tags: [tagName, ...tags],
      conversationId,
      workspaceId,
    });
  };

  const onRemoveTagPress = (tagName: string) => {
    setTagActionType('remove');
    const updatedTags = tags.filter((tag) => tag !== tagName);
    updateConversationTagsAPI({
      tags: updatedTags,
      conversationId,
      workspaceId,
    });
  };

  useEffect(() => {
    if (
      updateConversationTagsAPIResponse.isSuccess &&
      updateConversationTagsAPIResponse.data?.tags
    ) {
      const newTags = updateConversationTagsAPIResponse.data.tags;
      const updatedConversation = {
        ...currentConversation,
        metadata: {
          ...currentConversation?.metadata,
          tags: newTags,
        },
      };

      ref.current?.closeAssignMembersModal();
      dispatch(
        updateCurrentConversation(updatedConversation as ConversationData)
      );
      dispatch(
        showToast({
          message: `Tag ${tagActionType === 'create' ? 'Created' : 'Removed'} Successfully`,
          type: ErrorVariants.SUCCESS,
          canDisplay: true,
          responseStatus: 'Success',
        })
      );
    }
  }, [updateConversationTagsAPIResponse]);

  return (
    <ScreenWrapper
      containerStyle={{ backgroundColor: colors['lightTheme'].cloudedPearl }}
      backgroundColor={colors['lightTheme'].white}
    >
      <TopHeader
        headerText={customerName}
        onGoBack={handleGoBack}
        onClikInfoIcon={() => ref.current?.onConversationInfoModal()}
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
            ref.current?.onAssignMembersModal();
          }}
          onAddTagPress={() => {
            ref.current?.onAddTagsModal();
          }}
          onRemoveTagPress={onRemoveTagPress}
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
          contentContainerStyle={[globalStyles.pB100]}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        >
          <ConversationMessageList
            messages={messagesState}
            loading={listLoading}
            channelId={channelId}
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

      <ConversationDetailsModalGroup
        ref={ref}
        conversationId={conversationId}
        customerName={customerName}
        onCreateLoading={updateConversationTagsAPIResponse?.isLoading}
        onCreateNewTagPress={onCreateNewTagPress}
      />
    </ScreenWrapper>
  );
};
