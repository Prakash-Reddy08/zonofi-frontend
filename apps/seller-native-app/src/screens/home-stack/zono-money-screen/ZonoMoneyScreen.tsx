import { HomeStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import {
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
  Image,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { Treemap } from '@zonofi/seller-home-stack';
import {
  heightPercentageToDP,
  widthPercentageToDP,
} from 'react-native-responsive-screen';
import {
  rect,
  rrect,
  Group,
  RoundedRect,
  FitBox,
  Paint,
  Shadow,
  Box,
  BoxShadow,
  Canvas,
  useFont,
  useSVG,
} from '@shopify/react-native-skia';
import {
  colors,
  fontConfig,
  GradientView,
  Z_SVGS,
} from '@zonofi/seller-design-system';
import { Strings } from '@zonofi/zono-money-helpers';
import { Divider, ProgressBar } from 'react-native-paper';
import { DividerSplitDataItem } from './DividerSplitDataItem';
import {
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
} from './responsive-dimensions-viewport';
import { CustomerActivityFinanceSummaryCard } from './CustomerActivityFinanceSummaryCard';
import { SliceDiceMap } from './SliceDiceMap';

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
  const COLORS = [
    '#46917C',
    '#A84F44',
    '#755F98',
    '#439EC9',
    '#5466B1',
    '#DEA944',
    '#BC709F',
    '#D08937',
    '#ED1576',
    '#018b8f',
  ];

  const VARIATION_COLORS = [
    '#418370',
    '#9A4A40',
    '#655283',
    '#3797C4',
    '#4557A3',
    '#CB9A3E',
    '#AA608E',
    '#BE7D33',
    '#C51162',
    '#006063',
  ];
  const graphHeight = heightPercentageToDP(65);
  const graphWidth = widthPercentageToDP(78);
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
  // const route_svg = useSVG(Z_SVGS.RouteIconReq);
  // const routes = Image.resolveAssetSource(Z_SVGS.RouteIconReq);
  // console.log(routes, 'R');
  return (
    <GradientView style={{ flex: 1 }}>
      <ScrollView>
        <CustomerActivityFinanceSummaryCard />
        <SliceDiceMap />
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
});
