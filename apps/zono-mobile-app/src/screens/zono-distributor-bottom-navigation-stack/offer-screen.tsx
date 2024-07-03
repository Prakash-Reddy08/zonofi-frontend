import { EntityType, getCampaigns, store } from '@zonofi/seller-rtk-store';
import {
  OfferSchemesView,
  PromotionsView,
  TopHeader,
  colors,
  globalStyles,
  Strings,
  FeedsModal,
  ZONOAPPROUTES,
} from '@zonofi/zono-app';
import { ZonoDistributorBottomNavigationStackNavProps } from '../../navigation';
import { DrawerActions } from '@react-navigation/native';
import {
  StatusBar,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import {
  TabView,
  SceneMap,
  SceneRendererProps,
  NavigationState,
} from 'react-native-tab-view';
import React from 'react';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

export const OffersScreen: React.FC<
  ZonoDistributorBottomNavigationStackNavProps<'OffersScreen'>
> = ({ navigation, route }) => {
  const [index, setIndex] = React.useState(0);
  const layout = useWindowDimensions();
  const [offersCount, setOffersCount] = React.useState(0);
  const campaigns = getCampaigns(store.getState());
  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);
  const handlePresentModalPress = React.useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);

  const updateOffersCount = (count: number) => {
    setOffersCount(count);
  };

  const [routes] = React.useState([
    { key: 'first', title: 'Promotions' },
    { key: 'second', title: 'Offers' },
  ]);

  const FirstRoute = () => <PromotionsView campaigns={campaigns} />;

  const SecondRoute = () => (
    <OfferSchemesView updateOffersCount={updateOffersCount} />
  );

  const renderScene = SceneMap({
    first: FirstRoute,
    second: SecondRoute,
  });

  return (
    <>
      <TopHeader
        headerText={Strings.OFFERS}
        subHeaderText={`${
          campaigns?.length || 0
        } promotions  · ${offersCount} offers`}
        onOpenMenuDrawer={() => {
          navigation?.dispatch(DrawerActions?.toggleDrawer());
        }}
        onNavigateToFeeds={() => {
          //@ts-ignore
          navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
            screen: ZONOAPPROUTES.FEEDS_SCREEN,
          });
        }}
      />
      <StatusBar
        translucent
        backgroundColor={colors['lightTheme'].transparent}
      />
      <View
        style={[
          globalStyles.flex1,
          {
            marginBottom: route?.params?.bottomInsets
              ? route?.params?.bottomInsets + 10
              : 80,
            backgroundColor: colors['lightTheme'].transparent,
          },
        ]}
      >
        <TabView
          renderTabBar={(props) => <TabBar {...props} />}
          navigationState={{ index, routes }}
          renderScene={renderScene}
          onIndexChange={setIndex}
          initialLayout={{ width: layout.width }}
          style={[{ backgroundColor: colors['lightTheme'].background }]}
        />
      </View>
      <FeedsModal
        ref={bottomSheetModalRef}
        entityTypes={[EntityType.Order, EntityType.Claim]}
        navigation={navigation}
      />
    </>
  );
};

type TabBarProps = SceneRendererProps & {
  navigationState: NavigationState<any>;
};

const TabBar: React.FC<TabBarProps> = (props) => {
  return (
    <View
      style={[
        globalStyles.flexRow,
        globalStyles.pL16,
        globalStyles.gap16,
        globalStyles.borderSolidBottomWidth1,
        {
          backgroundColor: colors['lightTheme'].transparent,
          borderBottomColor: '#F1F2F4BF',
        },
      ]}
    >
      <Text
        style={[
          globalStyles.ttHovesMedium16,
          globalStyles.lineHeight20,
          props.navigationState.index === 0 ? styles.selectedTab : styles.tab,
        ]}
        onPress={() => props.jumpTo('first')}
      >
        {Strings.PROMOTIONS}
      </Text>
      <Text
        style={[
          globalStyles.ttHovesMedium16,
          globalStyles.lineHeight20,
          props.navigationState.index === 1 ? styles.selectedTab : styles.tab,
        ]}
        onPress={() => props.jumpTo('second')}
      >
        {Strings.SCHEMES}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  selectedTab: {
    color: '#000000',
    paddingBottom: 16,
    borderBottomWidth: 2,
    borderBottomColor: '#000000',
    paddingHorizontal: 16,
  },
  tab: {
    color: '#758195',
    paddingHorizontal: 16,
  },
});
