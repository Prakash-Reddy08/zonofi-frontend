import { ThemeContext } from '@zonofi/shared';
import React, { useContext, useRef, useState } from 'react';
import { StyleSheet, Animated } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { TopHeader } from '../DistributorHome/TopHeader';
import { LatestActivityReport } from '../LatestActivityReport/LatestActivityReport';
import { RevenueMetrics } from '../RevenueMetrics/RevenueMetrics';
import { DailySalesReport } from '../DailySalesReport/DailySalesReport';
import { TopAndBottomCustomers } from '../TopAndBottomCustomers/TopAndBottomCustomers';
import { TopAndBottomProducts } from '../TopAndBottomProducts/TopAndBottomProducts';
import moment from 'moment';
import { ReportsDateRangeSelector } from '../ReportsDateRangeSelector/ReportsDateRangeSelector';
import { SalesTeamReport } from '../SalesTeamReport/SalesTeamReport';
import './CompanyHome.scss';

export const CompanyHome: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const scrollPosition = useRef(new Animated.Value(0)).current;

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
        <RevenueMetrics />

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

        {view === 'dashboard' ? (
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
