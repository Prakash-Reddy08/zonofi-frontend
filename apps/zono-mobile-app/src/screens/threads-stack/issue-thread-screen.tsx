import {
  ChatHeader,
  MessageInput,
  MessageList,
  useGetChannelDetails,
  useGetCurrentChannelData,
} from '@zonofi/chats-native';
import { Text, ZONOAPPROUTES, colors, globalStyles } from '@zonofi/zono-app';
import React from 'react';
import { StatusBar, View } from 'react-native';
import { ThreadsStackNavProps } from '../../navigation';
import { StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { closeChatActionDrawer, dispatch } from '@zonofi/seller-rtk-store';

export const IssueThreadScreen: React.FC<
  ThreadsStackNavProps<'IssueThreadScreen'>
> = ({ navigation, route }) => {
  // Hooks
  const { hideInput, isApp, channelName } = useGetCurrentChannelData();
  const { getChannelDetails, channelDetails, channelDetailsIsLoading } =
    useGetChannelDetails({});

  React.useEffect(() => {
    if (route.params?.id) {
      getChannelDetails(route.params?.id, true);
    }
  }, [route.params?.id]);

  // Selectors

  const onGoBack = () => {
    navigation.goBack();
  };

  const onOpenDetails = () => {
    dispatch(closeChatActionDrawer());
    navigation.navigate(ZONOAPPROUTES.THREAD_DETAILS);
  };

  //@ts-ignore
  const insets = useSafeAreaInsets();
  const Header = () => {
    return (
      <View
        style={[
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.pH16,
          globalStyles.pT16,
          globalStyles.pB12,
          {
            marginTop: insets.top,
            backgroundColor: colors['lightTheme'].white,
            borderBottomColor: colors['lightTheme'].background,
          },
        ]}
      >
        <StatusBar
          translucent
          backgroundColor={colors['lightTheme'].white}
          barStyle={'dark-content'}
        />
        <Text
          style={[
            globalStyles.ttHovesMedium12,
            { color: colors['lightTheme'].primaryTextBlack },
          ]}
        >
          {channelDetails?.channelName}
        </Text>
      </View>
    );
  };
  return (
    <View style={[globalStyles.flex1]}>
      <Header />
      {/* <ChatHeader onOpenDetails={onOpenDetails} onGoBack={onGoBack} /> */}
      <MessageList
        isAppChannel={isApp}
        navigateToIssueThread={() => {}}
        channelId={route.params?.id}
      />
      <MessageInput hidden={hideInput} />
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
});
