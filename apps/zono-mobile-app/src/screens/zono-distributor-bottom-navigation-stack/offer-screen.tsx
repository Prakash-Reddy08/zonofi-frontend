import {
  EntityType,
  getCampaigns,
  store,
  getUserData,
  getWorkspace,
  getWorkspaceId,
  useAppSelector,
  useLazyGetCumulativeCampaignsQuery,
} from '@zonofi/seller-rtk-store';
import {
  ACTUAL_WIDTH,
  OfferSchemesView,
  PromotionsView,
  ZonoDistributorHomeScreenHeader,
  colors,
  getFormattedName,
  globalStyles,
  PNGS,
  Strings,
  FeedsModal,
  ZONOAPPROUTES,
} from '@zonofi/zono-app';
import { ZonoDistributorBottomNavigationStackNavProps } from '../../navigation';
import { DrawerActions } from '@react-navigation/native';
import {
  ScrollView,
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
  const campaigns = getCampaigns(store.getState());
  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);
  const handlePresentModalPress = React.useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);

  const [routes] = React.useState([
    { key: 'first', title: 'Promotions' },
    { key: 'second', title: 'Offers' },
  ]);

  const onHandlePress = () => {
    navigation.navigate(
      ZONOAPPROUTES.ZONO_DISTRIBUTOR_PRINCIPAL_SELECTION_SCREEN
    );
  };

  const FirstRoute = () => <PromotionsView campaigns={campaigns} />;

  const SecondRoute = () => (
    <OfferSchemesView
      imgUrl={require('./assets/png/scheme_offer.png')}
    />
  );

  const renderScene = SceneMap({
    first: FirstRoute,
    second: SecondRoute,
  });

  // React.useEffect(() => {
  //   fetchCampaigns({
  //     workspaceId,
  //   });
  //   console.log('fetchCampaigns');
  // }, []);

  return (
    <>
      <ZonoDistributorHomeScreenHeader
        headerText={Strings.OFFERS}
        subHeaderText={`3 offers · ${campaigns?.length || 0} promotions`}
        onOpenMenuDrawer={() => {
          navigation?.dispatch(DrawerActions?.toggleDrawer());
        }}
        navigateToFeeds={handlePresentModalPress}
      />
      <StatusBar backgroundColor={colors['lightTheme'].white} />
      <View
        style={[
          globalStyles.flex1,
          {
            marginBottom: route?.params?.bottomInsets
              ? route?.params?.bottomInsets + 10
              : 80,
          },
        ]}
      >
        <TabView
          renderTabBar={(props) => <TabBar {...props} />}
          navigationState={{ index, routes }}
          renderScene={renderScene}
          onIndexChange={setIndex}
          initialLayout={{ width: layout.width }}
        />
      </View>
      <FeedsModal
        ref={bottomSheetModalRef}
        entityTypes={[EntityType.Order, EntityType.Claim]}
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
        {
          backgroundColor: colors['lightTheme'].white,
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
