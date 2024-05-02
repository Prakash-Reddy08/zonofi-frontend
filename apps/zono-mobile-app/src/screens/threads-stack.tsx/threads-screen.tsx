import { StyleSheet, Text, View } from 'react-native';
import { ThreadsStackNavProps } from '../../navigation';
import {
  FeedsModal,
  InviteUserType,
  Strings,
  TopHeader,
  colors,
  getFormattedName,
  globalStyles,
} from '@zonofi/zono-app';
import { DrawerActions } from '@react-navigation/native';
import React from 'react';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  EntityType,
  getUserData,
  getWorkspace,
  store,
} from '@zonofi/seller-rtk-store';
import PagerView from 'react-native-pager-view';
import { CustomersScreen } from './customers-screen';

const DUMMY_MESSAGE_COUNT = 12;
export const ThreadsScreen: React.FC<ThreadsStackNavProps<'ThreadsScreen'>> = ({
  navigation,
  route,
}) => {
  const [selectedTab, setSelectedTab] = React.useState(0);
  const pagerViewRef = React.useRef<PagerView>();
  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);
  const handlePresentModalPress = React.useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);
  const userData = getUserData(store.getState());
  const workspace = getWorkspace(store.getState());
  const isSalesRoleEnabled = userData.inviteUserType === InviteUserType.SALES;
  const firmNameWithLabel = React.useMemo(() => {
    const firmName = getFormattedName(workspace?.spaceName || '');
    return isSalesRoleEnabled ? `Sales Rep · ${firmName}` : firmName;
  }, [isSalesRoleEnabled, workspace]);

  const onSelectTab = (tabIndex: number) => {
    pagerViewRef.current?.setPage(tabIndex);
    setSelectedTab(tabIndex);
  };

  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].homeScreen.backgroundColor },
        {
          marginBottom: route?.params?.bottomInsets
            ? route?.params?.bottomInsets + 10
            : 80,
        },
      ]}
    >
      <TopHeader
        onOpenMenuDrawer={() => {
          navigation?.dispatch(DrawerActions?.toggleDrawer());
        }}
        headerText={Strings.THREADS}
        subHeaderText={firmNameWithLabel}
        onNavigateToFeeds={() => {
          handlePresentModalPress();
        }}
        onSearchClick={() => {}}
        showSearch={true}
      />
      <TabView selectedTab={selectedTab} onSelectTab={onSelectTab} />
      <PagerView
        initialPage={0}
        ref={pagerViewRef}
        style={globalStyles.flex1}
        onPageSelected={(e) => {
          setSelectedTab(e.nativeEvent.position);
        }}
      >
        <CustomersScreen
          key="1"
          bottomInsets={
            route?.params?.bottomInsets ? route?.params?.bottomInsets + 10 : 80
          }
        />
        <View key="2">
          <Text>Second page</Text>
        </View>
        <View key="3">
          <Text>Third page</Text>
        </View>
      </PagerView>
      <FeedsModal
        ref={bottomSheetModalRef}
        entityTypes={[EntityType.Order, EntityType.Claim]}
      />
    </View>
  );
};

interface TabViewProps {
  selectedTab: number;
  onSelectTab: (index: number) => void;
}

const TabView: React.FC<TabViewProps> = ({ selectedTab, onSelectTab }) => {
  const tabBarData = [
    {
      headerText: Strings.CUSTOMERS,
    },
    {
      headerText: Strings.ISSUES,
    },
    {
      headerText: Strings.GROUPS,
    },
  ];
  return (
    <View style={[globalStyles.flexRowAlCenterJcFlexStart, globalStyles.mH16]}>
      {tabBarData.map((item, index) => (
        <View
          key={index}
          style={[
            globalStyles.flexRowAlCenterJcFlexStart,
            globalStyles.gap4,
            selectedTab === index ? styles.selectedTab : styles.tab,
          ]}
        >
          <Text
            style={[
              globalStyles.ttHovesMedium16,
              globalStyles.textAlignCenter,
              globalStyles.alignSelfCenter,
              {
                color:
                  selectedTab === index
                    ? colors['lightTheme'].black
                    : colors['lightTheme'].textPrimaryGrey,
              },
            ]}
            onPress={() => onSelectTab(index)}
          >
            {item.headerText}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesDemiBold12,
              globalStyles.borderRd100,
              globalStyles.p2,
              {
                color: colors['lightTheme'].white,
                backgroundColor: colors['lightTheme'].cherryRed,
              },
            ]}
          >
            {DUMMY_MESSAGE_COUNT}
          </Text>
        </View>
      ))}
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
