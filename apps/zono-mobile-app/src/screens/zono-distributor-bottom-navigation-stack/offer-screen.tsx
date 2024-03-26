import {
  getUserData,
  getWorkspace,
  getWorkspaceId,
  useAppSelector,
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

export const OffersScreen: React.FC<
  ZonoDistributorBottomNavigationStackNavProps<'OffersScreen'>
> = ({ navigation, route }) => {
  const workspaceName = useAppSelector(getWorkspace)?.spaceName || '';
  const workspaceId = useAppSelector(getWorkspaceId);
  const userName = useAppSelector(getUserData)?.firstName;
  const [index, setIndex] = React.useState(0);
  const layout = useWindowDimensions();
  const [routes] = React.useState([
    { key: 'first', title: 'Promotions' },
    { key: 'second', title: 'Offers' },
  ]);

  const FirstRoute = () => <PromotionsView />;

  const SecondRoute = () => (
    <OfferSchemesView imgUrl={require('./assets/png/scheme_offer.png')} />
  );

  const renderScene = SceneMap({
    first: FirstRoute,
    second: SecondRoute,
  });

  return (
    <>
      <ZonoDistributorHomeScreenHeader
        headerText={userName}
        subHeaderText={getFormattedName(workspaceName)}
        onOpenMenuDrawer={() => {
          navigation?.dispatch(DrawerActions?.toggleDrawer());
        }}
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
          globalStyles.ttHoversMedium16,
          globalStyles.lineHeight20,
          props.navigationState.index === 0 ? styles.selectedTab : styles.tab,
        ]}
        onPress={() => props.jumpTo('first')}
      >
        Promotions
      </Text>
      <Text
        style={[
          globalStyles.ttHoversMedium16,
          globalStyles.lineHeight20,
          props.navigationState.index === 1 ? styles.selectedTab : styles.tab,
        ]}
        onPress={() => props.jumpTo('second')}
      >
        Schemes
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
