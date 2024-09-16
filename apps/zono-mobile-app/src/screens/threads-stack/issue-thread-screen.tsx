import {
  MessageInput,
  MessageList,
  useGetIssueThread,
} from '@zonofi/chats-native';
import { Text, TopHeader, colors, globalStyles } from '@zonofi/zono-app';
import moment from 'moment';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { ThreadsStackNavProps } from '../../navigation';

export const IssueThreadScreen: React.FC<
  ThreadsStackNavProps<'IssueThreadScreen'>
> = ({ navigation, route }) => {
  // Hook
  const {
    channelDetails,
    channelDetailsIsLoading,
    onUpdateThread,
    currentChannelInfo,
    updateThreadAPIResponse,
  } = useGetIssueThread({ channelId: route.params?.id });

  const onGoBack = () => {
    navigation.goBack();
  };

  const isThreadActive = React.useMemo(
    () => currentChannelInfo?.isActive,
    [currentChannelInfo?.isActive]
  );
  const IssueThreadAction: React.FC<{ isActive: boolean }> = ({ isActive }) => {
    return (
      <TouchableOpacity
        onPress={onUpdateThread}
        style={[
          globalStyles.alCentJcCenter,
          globalStyles.pH8,
          globalStyles.pV4,
          globalStyles.borderRd12,
          isActive ? styles.resolveAction : styles.reOpenAction,
        ]}
      >
        <Text
          style={[
            globalStyles.textAlignCenter,
            globalStyles.ttHovesMedium12,
            isActive ? styles.resolveActionText : styles.reOpenActionText,
          ]}
        >
          {updateThreadAPIResponse?.isLoading
            ? 'Please wait...'
            : isActive
            ? `Mark as Resolved`
            : 'Re-Open Issue'}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={[globalStyles.flex1]}>
      <TopHeader
        onGoBack={onGoBack}
        headerText={channelDetails?.channelName}
        subHeaderText={`Created on: ${moment(channelDetails?.createdAt).format(
          'DD/MM/YYYY'
        )}`}
        extraAction={<IssueThreadAction isActive={isThreadActive} />}
      />
      {/* <View style={[{ backgroundColor: colors['lightTheme'].white }]}>
        <IssueThreadAction isActive={isThreadActive} />
      </View> */}
      <MessageList
        isAppChannel={false}
        navigateToIssueThread={() => {}}
        channelId={route.params?.id}
      />
      <MessageInput hidden={!channelDetails?.isActive} />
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
    backgroundColor: colors['lightTheme'].middleGreen,
  },
  resolveActionText: {
    color: colors['lightTheme'].white,
  },
  reOpenAction: {
    backgroundColor: colors['lightTheme'].white,
    borderWidth: 1,
    borderColor: colors['lightTheme'].lynxBlue,
  },
  reOpenActionText: {
    color: colors['lightTheme'].lynxBlue,
  },
});
