import { HomeStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import {
  Text,
  View,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { Treemap } from '@zonofi/seller-home-stack';
import {
  heightPercentageToDP,
  widthPercentageToDP,
} from 'react-native-responsive-screen';
import { useFont } from '@shopify/react-native-skia';
import { colors, fontConfig, GradientView } from '@zonofi/seller-design-system';
import { Strings } from '@zonofi/zono-money-helpers';
import {
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import {
  SliceDiceMap,
  CustomerActivityFinanceSummaryCard,
} from '@zonofi/seller-home-stack';
import { COLORS, VARIATION_COLORS } from '@zonofi/seller-utilities';
import { LoadingSpinner } from '@zonofi/zono-money-design-system';

export const data = {
  name: 'Records',
  children: [
    {
      dueDate: '2022-07-04T07:07:16.000Z',
      workspaceId: '70fd720e-d151-4cd2-ae4d-021dad4c55bc',
      routeId: '98046683-f207-4445-85c7-7f7abad5f5aa',
      routeName: 'DSNR',
      routeLineage: null,
      dueAmount: 87420,
      noOfDueInvoices: 7,
      noOfCustomers: 6,
    },
    {
      dueDate: '2022-07-20T07:26:44.000Z',
      workspaceId: '70fd720e-d151-4cd2-ae4d-021dad4c55bc',
      routeId: '6aa07e30-ed61-43f9-857f-1929ca95ba75',
      routeName: 'vanasthalipuram',
      routeLineage: null,
      dueAmount: 16050,
      noOfDueInvoices: 3,
      noOfCustomers: 3,
    },
    {
      dueDate: '2022-09-22T00:39:57.000Z',
      workspaceId: '70fd720e-d151-4cd2-ae4d-021dad4c55bc',
      routeId: '77d6775c-270d-4f85-b1af-475bef2d9c6e',
      routeName: 'Cherlapally',
      routeLineage: null,
      dueAmount: 45000,
      noOfDueInvoices: 1,
      noOfCustomers: 1,
    },
    {
      dueDate: '2022-08-28T06:24:59.000Z',
      workspaceId: '70fd720e-d151-4cd2-ae4d-021dad4c55bc',
      routeId: '47173b16-1eb0-47a0-9080-11b236db1303',
      routeName: 'Survey',
      routeLineage: null,
      dueAmount: 48800,
      noOfDueInvoices: 8,
      noOfCustomers: 4,
    },
    {
      dueDate: '2022-07-02T07:07:25.000Z',
      workspaceId: '70fd720e-d151-4cd2-ae4d-021dad4c55bc',
      routeId: '9c416333-52d0-4139-8744-cbd7b9703d52',
      routeName: 'Amberpet',
      routeLineage: null,
      dueAmount: 66248,
      noOfDueInvoices: 17,
      noOfCustomers: 10,
    },
    {
      dueDate: '2022-09-03T06:03:57.000Z',
      workspaceId: '70fd720e-d151-4cd2-ae4d-021dad4c55bc',
      routeId: 'e6e399f1-36d1-48fa-b8d4-e280de1d74db',
      routeName: 'Balaji Nagar',
      routeLineage: null,
      dueAmount: 23344,
      noOfDueInvoices: 1,
      noOfCustomers: 1,
    },
    {
      dueDate: '2022-08-04T22:23:56.000Z',
      workspaceId: '70fd720e-d151-4cd2-ae4d-021dad4c55bc',
      routeId: '832f8ab2-e971-44a3-bf1e-33693d7e55e8',
      routeName: 'Yapral',
      routeLineage: null,
      dueAmount: 12000,
      noOfDueInvoices: 2,
      noOfCustomers: 2,
    },
    {
      dueDate: '2022-09-18T00:40:02.000Z',
      workspaceId: '70fd720e-d151-4cd2-ae4d-021dad4c55bc',
      routeId: 'e09f9f35-3efd-442e-949b-7a2b5ccccd69',
      routeName: 'Hayathnagar',
      routeLineage: null,
      dueAmount: 10000,
      noOfDueInvoices: 1,
      noOfCustomers: 1,
    },
    {
      dueDate: '2022-08-20T00:02:58.000Z',
      workspaceId: '70fd720e-d151-4cd2-ae4d-021dad4c55bc',
      routeId: '08a7043f-4bca-4102-9933-d11fcb51d978',
      routeName: 'Tarnaka',
      routeLineage: null,
      dueAmount: 7940,
      noOfDueInvoices: 2,
      noOfCustomers: 2,
    },
  ],
};

export const ZonoMoneyScreen: React.FC<
  HomeStackNavProps<'ZonoMoneyScreen'>
> = ({ navigation }) => {
  const [scrollEnabled, setscrollEnabled] = React.useState(true);
  const [loading, setLoading] = React.useState(true);
  const graphHeight = heightPercentageToDP(64);
  const graphWidth = widthPercentageToDP(76);
  const font = useFont(
    require('../../../assets/fonts/FiraSans-SemiBold.ttf'),
    12
  );
  const font_light = useFont(
    require('../../../assets/fonts/FiraSans-Light.ttf'),
    12
  );
  const font_light_17 = useFont(
    require('../../../assets/fonts/FiraSans-Light.ttf'),
    17
  );
  const enableScroll = () => {
    setscrollEnabled(true);
  };

  const disableScroll = () => {
    setscrollEnabled(false);
  };
  return (
    <GradientView style={{ flex: 1 }}>
      <ScrollView scrollEnabled={scrollEnabled}>
        <CustomerActivityFinanceSummaryCard />
        <SliceDiceMap />
        <View style={styles.treemapWrapperContainer}>
          <View style={styles.treemapHeader}>
            <Text style={styles.dueTodayCustomerText}>
              {Strings.DUE_TODAY_BY_CUST}
            </Text>
          </View>
          <View
            onTouchStart={disableScroll}
            onTouchEnd={enableScroll}
            onTouchCancel={enableScroll}
            style={styles.alignItemsCenter}
          >
            {!loading ? (
              <LoadingSpinner
                size={'large'}
                containerStyle={{
                  paddingVertical: hvp(80),
                  paddingHorizontal: wvp(60),
                }}
              />
            ) : (
              <Treemap
                data={data}
                canvasHeight={graphHeight}
                canvasWidth={graphWidth}
                fontLight12={font_light}
                fontLight17={font_light_17}
                fontSemiBold={font}
                // iconSVG={route_svg}
                primaryColors={COLORS}
                secondaryColors={VARIATION_COLORS}
                tooltipHeight={100}
                tooltipWidth={100}
              />
            )}
          </View>
        </View>
      </ScrollView>
    </GradientView>
  );
};

const styles = StyleSheet.create({
  verticalDivider: {
    backgroundColor: colors.metallicSilver.color,
    width: 0.4,
    height: heightPercentageToDP(5),
  },
  treemapWrapperContainer: {
    backgroundColor: colors.darkGunmetal.primary,
    marginTop: hvp(10),
    borderBottomLeftRadius: 6,
    borderBottomRightRadius: 6,
  },
  treemapHeader: {
    backgroundColor: colors.gunMetal.color,
    flex: 1,
    flexDirection: 'row',
    paddingHorizontal: wvp(7),
    paddingVertical: hvp(9),
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
  },
  dueTodayCustomerText: {
    ...fontConfig.default.medium,
    fontSize: 12,
    color: colors.white.color,
  },
  alignItemsCenter: { alignItems: 'center' },
});
