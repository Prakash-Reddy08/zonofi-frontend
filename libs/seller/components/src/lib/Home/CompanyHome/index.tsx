import { NotificationTypeEnum, ThemeContext, colors } from '@zonofi/shared';
import React, { useContext, useRef, useState } from 'react';
import { StyleSheet, Text, View, Animated } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { ConsolidatedDataStrip } from './consolidated-data-strip';
import {
  DistributorReturnsChart,
  OTIFChart,
  SalesReportChart,
  TopSellingItems,
} from '../../Dashboards';
import { TopHeader } from '../DistributorHome/TopHeader';
import {
  getLinkedWorkspaces,
  getPrincipalWorkspaceDetails,
  getWorkspace,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import './CompanyHome.scss';
import { DailySalesReport } from '../DailySalesReport/DailySalesReport';
import { TopAndBottomCustomers } from '../TopAndBottomCustomers/TopAndBottomCustomers';
import { TopAndBottomProducts } from '../TopAndBottomProducts/TopAndBottomProducts';
import moment from 'moment';
import { ReportsDateRangeSelector } from '../ReportsDateRangeSelector/ReportsDateRangeSelector';
import { SalesTeamReport } from '../SalesTeamReport/SalesTeamReport';
import { RevenueMetrics } from '../RevenueMetrics/RevenueMetrics';
import { triggerToast } from '@zonofi/seller-design-system';

const mockDataProducts = [
  {
    skuCode: 'ELH45JRBGX',
    productTitle: 'Azithromycin',
    saleAmount: '₹ 134.53 Lakh',
    change: {
      percent: '1.2%',
      increase: true,
    },
  },
  {
    skuCode: 'RR0AQAJTG5',
    productTitle: 'Cefotaxime',
    saleAmount: '₹ 130.83 Lakh',
    change: {
      percent: '1.0%',
      increase: true,
    },
  },
  {
    skuCode: 'WK1614FT52',
    productTitle: 'Cetirizine',
    saleAmount: '₹ 128.38 Lakh',
    change: {
      percent: '1.8%',
      increase: true,
    },
  },
  {
    skuCode: 'N12D76VE38',
    productTitle: 'Diethylcarbamazine',
    saleAmount: '₹ 98.38 Lakh',
    change: {
      percent: '1.5%',
      increase: false,
    },
  },
  {
    skuCode: 'ERRONGRO80',
    productTitle: 'Paracetamol',
    saleAmount: '₹ 64.94 Lakh',
    change: {
      percent: '2.1%',
      increase: true,
    },
  },
];
const mockDataSchemes = [
  {
    skuCode: 'D0E8A7',
    productTitle: 'Summer sale',
    saleAmount: '₹ 134.53 Lakh',
    change: {
      percent: '132%',
      increase: true,
    },
  },
  {
    skuCode: 'UEFKQP',
    productTitle: 'July Month Sale',
    saleAmount: '₹ 130.83 Lakh',
    change: {
      percent: '212%',
      increase: true,
    },
  },
  {
    skuCode: 'YNL6AV',
    productTitle: 'Any product 5% off',
    saleAmount: '₹ 128.38 Lakh',
    change: {
      percent: '98%',
      increase: true,
    },
  },
  {
    skuCode: 'TOF8LP',
    productTitle: 'Diethylcarbamazine',
    saleAmount: '₹ 98.38 Lakh',
    change: {
      percent: '139%',
      increase: true,
    },
  },
  {
    skuCode: 'KZIAWW',
    productTitle: 'Paracetamol',
    saleAmount: '₹ 64.94 Lakh',
    change: {
      percent: '148%',
      increase: true,
    },
  },
];

const productcolumnConfig = {
  skuCode: {
    name: 'SKU',
    headerColor: '#616976',
    headerFontSize: 12,
    isHyperlink: true,
  },
  productTitle: {
    name: 'Product Title',
    headerFontSize: 12,
    headerColor: '#616976',
  },
  saleAmount: {
    name: 'Sale Amount',
    alignment: 'flex-end',
    headerFontSize: 12,
    headerColor: '#616976',
  },
};

const schemeColumnConfig = {
  skuCode: {
    name: 'Scheme Code',
    headerFontSize: 12,
    headerColor: '#616976',
    isHyperlink: true,
  },
  productTitle: {
    headerColor: '#616976',
    headerFontSize: 12,
    name: 'Scheme Name',
  },
  saleAmount: {
    name: 'Sale Amount',
    alignment: 'flex-end',
    headerFontSize: 12,
    headerColor: '#616976',
  },
};

export const CompanyHome: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const scrollPosition = useRef(new Animated.Value(0)).current;

  const workspaceData = useAppSelector(getWorkspace);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

  const loggedInUserType = useGetLoggedInUserType();
  const linkedWorkspace = useAppSelector(getLinkedWorkspaces)?.find(
    (x) => x.id === selectedPrincipal?.id
  );
  const companyName = ['principal', 'cfa'].includes(loggedInUserType)
    ? workspaceData?.spaceName
    : linkedWorkspace?.spaceName;

  const [dateRange, setDateRange] = useState({
    startDate: new Date(moment().subtract(7, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
    key: 'selection',
  });

  return (
    <LinearGradient
      colors={Object.values(theme.linearGradient)}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      // @ts-ignore
      style={{
        flex: 1,
        maxHeight: '100vh',
        paddingHorizontal: 15,
        paddingVertical: 8,
        paddingBottom: 15,
      }}
    >
      <button
        onClick={() => {
          triggerToast({
            title: 'Channel Created!',
            body: 'A new channel South Group with 7 customers has been created in the WhatsApp folder.',
            orderId: '',
            inviteId: '',
            notificationType: NotificationTypeEnum.WAPPGROUPSYNCED,
            channelId: '',
            poFileId: '',
            orderType: '',
          });
        }}
      >
        Heloo
      </button>
      <TopHeader scrollPosition={scrollPosition} />
      <Animated.ScrollView
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollPosition } } }],
          { useNativeDriver: false }
        )}
        contentInsetAdjustmentBehavior="automatic"
      >
        {loggedInUserType === 'principal' ? (
          <RevenueMetrics />
        ) : (
          <ConsolidatedDataStrip />
        )}

        {loggedInUserType === 'sales' || loggedInUserType === 'principal' ? (
          <>
            <div className="company-home-report">
              <div className="company-home-report-header">
                <span
                  className="company-home-report-title"
                  style={{ ...theme.fontConfig.bold }}
                >
                  Sales Team Report
                </span>
                <ReportsDateRangeSelector
                  dateRange={dateRange}
                  setDateRange={setDateRange}
                />
              </div>

              <SalesTeamReport
                startDate={moment(dateRange?.startDate).format('yyyy-MM-DD')}
                endDate={moment(dateRange?.endDate).format('yyyy-MM-DD')}
              />
            </div>

            <div className="company-home-report">
              <div className="company-home-report-header">
                <span
                  className="company-home-report-title"
                  style={{ ...theme.fontConfig.bold }}
                >
                  Daily Sale Report
                </span>
              </div>
              <DailySalesReport
                startDate={moment(dateRange?.startDate).format('yyyy-MM-DD')}
                endDate={moment(dateRange?.endDate).format('yyyy-MM-DD')}
              />
            </div>

            <div className="company-home-report">
              <TopAndBottomCustomers
                startDate={moment(dateRange?.startDate).format('yyyy-MM-DD')}
                endDate={moment(dateRange?.endDate).format('yyyy-MM-DD')}
              />
            </div>

            <div className="company-home-report">
              <TopAndBottomProducts
                startDate={moment(dateRange?.startDate).format('yyyy-MM-DD')}
                endDate={moment(dateRange?.endDate).format('yyyy-MM-DD')}
              />
            </div>
          </>
        ) : null}
        {/*
        <View>
          <Text
            style={[
              theme.fontConfig.bold,
              { color: theme.text.primary, fontSize: 16, marginVertical: 16 },
            ]}
          >
            Metricss
          </Text>
          <View style={styles.gap20}>
            <View
              style={[
                // @ts-ignore
                {
                  display: 'flex',
                  flexDirection: 'row',
                  maxWidth: '110vw',
                  justifyContent: 'flex-start',
                  flexWrap: 'wrap',
                },
                styles.gap20,
              ]}
            >
              <SalesReportChart minWidth={420} />
              <OTIFChart companyName={companyName} minWidth={420} />
              <TopSellingItems
                headerText="Top 5 Moving Products"
                data={mockDataProducts}
                columnConfig={productcolumnConfig}
              />
              <TopSellingItems
                headerText="Top 5 Schemes"
                data={mockDataSchemes}
                columnConfig={schemeColumnConfig}
              />
            </View>
            {/* <DistributorReturnsChart scrollPosition={scrollPosition} /> */}
        {/*</View>
        </View> */}
      </Animated.ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gap20: {
    // @ts-ignore
    gap: 20,
  },
});
