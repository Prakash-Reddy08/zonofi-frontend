import { ThemeContext } from '@zonofi/shared';
import React, { useContext, useRef, useState } from 'react';
import { StyleSheet, Animated } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { ConsolidatedDataStrip } from './consolidated-data-strip';
import { TopHeader } from '../DistributorHome/TopHeader';
import { LatestActivityReport } from '../LatestActivityReport/LatestActivityReport';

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

export const CompanyHome: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const scrollPosition = useRef(new Animated.Value(0)).current;

  const workspaceData = useAppSelector(getWorkspace);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

  const loggedInUserType = useGetLoggedInUserType();
  const linkedWorkspace = useAppSelector(getLinkedWorkspaces)?.find(
    (x) => x.id === selectedPrincipal?.id
  );

  const [view, setView] = useState<'dashboard' | 'daybook'>('dashboard');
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

        <div
          className="company-home-report-tabs"
          style={{ ...theme.fontConfig.regular }}
        >
          <div
            className={`company-home-report-tab ${
              view === 'dashboard' && 'tab-active'
            }`}
            onClick={() => setView('dashboard')}
          >
            Dashboard
          </div>
          <div
            className={`company-home-report-tab ${
              view === 'daybook' && 'tab-active'
            }`}
            onClick={() => setView('daybook')}
          >
            DayBook
          </div>
        </div>

        {view === 'daybook' && (
          <div className="company-home-report">
            <div className="company-home-report-header">
              <span
                className="company-home-report-title"
                style={{ ...theme.fontConfig.bold }}
              >
                Latest Activity
              </span>
            </div>
            <LatestActivityReport />
          </div>
        )}

        {view === 'dashboard' &&
        (loggedInUserType === 'sales' || loggedInUserType === 'principal') ? (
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
