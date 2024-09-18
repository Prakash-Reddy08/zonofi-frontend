import {
  MessageInput,
  MessageList,
  useChatActionViewIssueThread,
} from '@zonofi/chats-native';
import { Text, TopHeader, colors, globalStyles } from '@zonofi/zono-app';
import moment from 'moment';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { ThreadsStackNavProps } from '../../navigation';
import { closeChatActionDrawer, dispatch } from '@zonofi/seller-rtk-store';

export const IssueThreadScreen: React.FC<
  ThreadsStackNavProps<'IssueThreadScreen'>
> = ({ navigation, route }) => {
  // Hook
  const {
    channelDetails,
    onUpdateThread,
    updateThreadAPIResponse,
    isThreadActive,
  } = useChatActionViewIssueThread({
    onSuccess: () => {},
    channelId: route.params?.id,
  });

  const onGoBack = () => {
    navigation.goBack();
  };

  const onOpenDetails = () => {
    dispatch(closeChatActionDrawer());
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.THREAD_DETAILS);
  };

  const IssueThreadAction: React.FC<{ isActive: boolean }> = ({ isActive }) => {
    return (
      <TouchableOpacity
        onPress={onUpdateThread}
        style={[
          globalStyles.alCentJcCenter,
          globalStyles.pH12,
          globalStyles.pV8,
          globalStyles.borderRd16,
          isActive ? styles.resolveAction : styles.reOpenAction,
        ]}
      >
        <Text
          style={[
            globalStyles.textAlignCenter,
            globalStyles.ttHovesDemiBold14,
            isActive ? styles.resolveActionText : styles.reOpenActionText,
          ]}
        >
          {updateThreadAPIResponse?.isLoading
            ? 'Please wait...'
            : isActive
            ? 'Close Issue'
            : 'Reopen'}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={[globalStyles.flex1]}>
      <TopHeader
        onGoBack={onGoBack}
        onClikInfoIcon={onOpenDetails}
        headerText={channelDetails?.channelName}
        subHeaderText={`Created on: ${moment(channelDetails?.createdAt).format(
          'DD/MM/YYYY'
        )}`}
        extraAction={<IssueThreadAction isActive={isThreadActive} />}
      />
      <MessageList
        isAppChannel={false}
        navigateToIssueThread={() => {}}
        channelId={route.params?.id}
      />
      <MessageInput hidden={!isThreadActive} channelId={route.params?.id} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: 40,
    paddingHorizontal: 16,
    paddingBottom: 16,
    backgroundColor: colors['lightTheme'].white,
  },
  resolveAction: {
    backgroundColor: colors['lightTheme'].black,
  },
  resolveActionText: {
    color: colors['lightTheme'].white,
  },
  reOpenAction: {
    backgroundColor: colors['lightTheme'].white,
    borderWidth: 1,
    borderColor: colors['lightTheme'].black,
  },
  reOpenActionText: {
    color: colors['lightTheme'].black,
  },
});
