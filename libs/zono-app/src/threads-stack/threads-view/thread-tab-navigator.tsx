import React, { forwardRef, Ref, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { colors, globalStyles } from '../../styles';
import {
  getTotalUnreadCountByType,
  getWorkspace,
  TrackEventType,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ChannelCustomType } from '@zonofi/chats-common';
import { Strings } from '../../constants';
import { TouchableEvent } from '../../common';

interface ThreadsTabNavigatorProps {
  selectedTab: number;
  onTabPress: (val: number) => void;
}

const MIN_TAB_WIDTH = 120;

interface ThreadsTabData {
  headerText: string;
  hasUnread: boolean;
}

export const ThreadsTabNavigator = forwardRef(
  (props: ThreadsTabNavigatorProps, ref: Ref<ScrollView>) => {
    const workspace = useAppSelector(getWorkspace);
    const isBuyerAndSeller = workspace?.isBuyer && workspace?.isSeller;

    const {
      customerThreadUnreadCount,
      issueThreadUnreadCount,
      groupThreadUnreadCount,
    } = useAppSelector(getTotalUnreadCountByType);

    const threadsData: Partial<Record<ChannelCustomType, ThreadsTabData>> =
      useMemo(
        () => ({
          [ChannelCustomType.CustomerThread]: {
            headerText: isBuyerAndSeller ? Strings.PARTIES : Strings.CUSTOMERS,
            hasUnread: customerThreadUnreadCount > 0,
          },
          [ChannelCustomType.IssueThread]: {
            headerText: Strings.ISSUES,
            hasUnread: issueThreadUnreadCount > 0,
            eventType: TrackEventType.CLICK_ISSUES,
          },
          [ChannelCustomType.GroupThread]: {
            headerText: Strings.GROUPS,
            hasUnread: groupThreadUnreadCount > 0,
          },
        }),
        [
          customerThreadUnreadCount,
          groupThreadUnreadCount,
          isBuyerAndSeller,
          issueThreadUnreadCount,
        ]
      );

    return (
      <View>
        <ScrollView
          ref={ref}
          style={[
            globalStyles.borderBWith1,
            { borderBottomColor: colors['lightTheme'].background },
          ]}
          contentContainerStyle={[
            globalStyles.flexRowAlCenterJcSpaceBetn,
            globalStyles.flex1,
            globalStyles.pH12,
            {
              backgroundColor: colors['lightTheme'].white,
            },
          ]}
          horizontal
          showsHorizontalScrollIndicator={false}
        >
          {Object.entries(threadsData).map(([id, item], index) => (
            <ThreadsTab key={id} {...props} {...item} id={index} />
          ))}
        </ScrollView>
      </View>
    );
  }
);

interface ThreadsTabProps extends ThreadsTabNavigatorProps {
  id: number;
  headerText: string;
  hasUnread: boolean;
  eventType?: TrackEventType;
}

const ThreadsTab: React.FC<ThreadsTabProps> = ({
  id,
  selectedTab,
  onTabPress,
  headerText,
  hasUnread,
  eventType,
}) => {
  return (
    <View
      style={[
        globalStyles.flexRowAlCenterJcCenter,
        globalStyles.gap4,
        selectedTab === id ? styles.selectedTab : styles.tab,
        { minWidth: MIN_TAB_WIDTH },
      ]}
    >
      <TouchableEvent eventType={eventType} onPress={() => onTabPress(id)}>
        <Text
          style={[
            globalStyles.ttHovesMedium16,
            globalStyles.textAlignCenter,
            globalStyles.alignSelfCenter,
            {
              color:
                selectedTab === id
                  ? colors['lightTheme'].black
                  : colors['lightTheme'].textPrimaryGrey,
            },
          ]}
        >
          {headerText}
        </Text>
      </TouchableEvent>
      {hasUnread && (
        <View
          style={[
            globalStyles.flexRowAlCenterJcCenter,
            globalStyles.borderRd100,
            globalStyles.WH8,
            {
              backgroundColor: colors['lightTheme'].cherryRed,
            },
          ]}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  selectedTab: {
    paddingBottom: 16,
    borderBottomWidth: 2,
    borderBottomColor: '#000000',
    paddingHorizontal: 16,
  },
  tab: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  bubbleContainer: {
    backgroundColor: colors['lightTheme'].cherryRed,
  },
});
