import React, { forwardRef, Ref, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { colors, globalStyles } from '../../styles';
import {
  getTotalUnreadCountByType,
  getWorkspace,
  TrackEventType,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { ACTUAL_WIDTH } from '../../constants';
import { TouchableEvent } from '../../common';
import {
  FilterSelectionItemOptions,
  InviteUserType,
  ThreadsScreenTabs,
} from '../../types';
import { Strings } from '../../locales';
import { ConversationFilterComp, CustomerFilterComp } from '../threads-list';

interface ThreadsTabNavigatorProps {
  selectedTab: number;
  onTabPress: (val: number) => void;
  onFilterPress?: () => void;
  openAppliedFilters?: (filter: FilterSelectionItemOptions) => void;
}

const MIN_TAB_WIDTH = ACTUAL_WIDTH / 3;

interface ThreadsTabData {
  headerText: string;
  hasUnread: boolean;
  eventType?: TrackEventType;
  chipFilterComp?: React.ReactNode;
}

export const ThreadsTabNavigator = forwardRef(
  (props: ThreadsTabNavigatorProps, ref: Ref<ScrollView>) => {
    const workspace = useAppSelector(getWorkspace);
    const isBuyerAndSeller = workspace?.isBuyer && workspace?.isSeller;
    const loggedInUser = useGetLoggedInUserType();

    const { onFilterPress, openAppliedFilters, selectedTab } = props;

    const {
      customerThreadUnreadCount,
      issueThreadUnreadCount,
      groupThreadUnreadCount,
    } = useAppSelector(getTotalUnreadCountByType);

    const threadsData: Partial<Record<ThreadsScreenTabs, ThreadsTabData>> =
      useMemo(() => {
        const data: Partial<Record<ThreadsScreenTabs, ThreadsTabData>> = {};

        if (loggedInUser === InviteUserType.SALES_LOWER) {
          data[ThreadsScreenTabs.Routes] = {
            headerText: Strings.ROUTES,
            hasUnread: false,
          };
        } else {
          data[ThreadsScreenTabs.Conversations] = {
            headerText: Strings.CONVERSATIONS,
            hasUnread: false,
            chipFilterComp: (
              <ConversationFilterComp
                onFilterPress={onFilterPress}
                openAppliedFilters={openAppliedFilters}
              />
            ),
          };
        }

        // Common tabs
        data[ThreadsScreenTabs.Customers] = {
          headerText: isBuyerAndSeller ? Strings.PARTIES : Strings.CUSTOMERS,
          hasUnread: customerThreadUnreadCount > 0,
          chipFilterComp: <CustomerFilterComp onFilterPress={onFilterPress} />,
        };

        // data[ThreadsScreenTabs.Groups] = {
        //   headerText: Strings.GROUPS,
        //   hasUnread: groupThreadUnreadCount > 0,
        // };

        data[ThreadsScreenTabs.Issues] = {
          headerText: Strings.ISSUES,
          hasUnread: issueThreadUnreadCount > 0,
          eventType: TrackEventType.CLICK_ISSUES,
        };

        return data;
      }, [
        customerThreadUnreadCount,
        groupThreadUnreadCount,
        isBuyerAndSeller,
        issueThreadUnreadCount,
        loggedInUser,
      ]);

    const activeChipFilter = useMemo(() => {
      return Object.values(threadsData)[selectedTab]?.chipFilterComp ?? null;
    }, [threadsData, selectedTab]);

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
            { backgroundColor: colors['lightTheme'].white },
          ]}
          horizontal
          showsHorizontalScrollIndicator={false}
        >
          {Object.entries(threadsData).map(([id, item], index) => (
            <ThreadsTab key={id} {...props} {...item} id={index} />
          ))}
        </ScrollView>
        {activeChipFilter && <View>{activeChipFilter}</View>}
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
        globalStyles.flex1,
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
    borderBottomColor: colors['lightTheme'].transparent,
  },
  bubbleContainer: {
    backgroundColor: colors['lightTheme'].cherryRed,
  },
});
