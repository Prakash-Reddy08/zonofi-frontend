import {
  ThemeContext,
  globalStyles,
  NewSwitchTabs,
  ReportsDateDefaultOptionsArray,
  SHARED_SVGS,
  DateFilter,
  SelectedReportDate,
  CustomPopUp,
} from '@zonofi/shared';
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
import DateList from '../DateList/DateList';
import { DateRangeCalendar, Z_SVGS } from '@zonofi/seller-design-system';
import { BusinessMetrics } from '../BusinessMetrics/BusinessMetrics';
import { ZoAICockpit } from '../ZoAiCockpit/ZoAiCockpit';
import { SegmentAnalysis } from '../SegmentAnalysis/SegmentAnalysis';
import { DateDropdown } from '../DateDropdown/date-dropdown';

export const CompanyHome: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const scrollPosition = useRef(new Animated.Value(0)).current;

  const dateRef = useRef(null);
  const popupRef = useRef(null);

  const [openDateList, setOpenDateList] = useState(false);

  const [selectedDate, setSelectedDate] = useState<SelectedReportDate>({
    label: DateFilter.This_Week,
    dateTime: {
      startDate: new Date(moment().startOf('week').toDate()),
      endDate: new Date(moment().format('YYYY-MM-DD')),
    },
  });
  const [compare, setCompare] = useState<boolean>(true);

  const setDateSelectionRange = (val: { startDate: Date; endDate: Date }) => {
    setSelectedDate({
      label: DateFilter.CUSTOM_DATE,
      dateTime: {
        startDate: val.startDate,
        endDate: val.endDate,
      },
    });
  };

  const [tab, setTab] = React.useState(0);
  const tabs = [
    { tabName: 'Dashboard', tabIcon: null },
    { tabName: 'Day Book', tabIcon: null },
    // { tabName: 'ZoAnalyser', tabIcon: null },
  ];
  React.useEffect(() => {
    setSelectedDate({
      label: DateFilter.This_Week,
      dateTime: {
        startDate: new Date(moment().startOf('week').toDate()),
        endDate: new Date(moment().format('YYYY-MM-DD')),
      },
    });
  }, [tab]);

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
        {/* <div className="company-home-build-your-own-metrics">
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <img src={SHARED_SVGS.MertricsIcon} alt="" />
            <div
              className="build-your-own-metrics-heading"
              style={theme.fontConfig.regular}
            >
              Build your own metric...
            </div>
          </div>
          <div>
            {' '}
            <span
              style={{
                padding: 8,
                borderRadius: 4,
                width: 100,
                textAlign: 'center',
                backgroundColor: '#F9E9D4',
                display: 'inline-block',
                ...{
                  fontSize: 12,
                  ...theme.fontConfig.bold,
                  color: '#A37151',
                },
              }}
            >
              COMING SOON
            </span>
          </div>
        </div> */}
        {/* <RevenueMetrics /> */}
        <div className="company-home-report-header">
          <NewSwitchTabs
            tabs={tabs}
            selectedTab={tab}
            setSelectedTab={setTab}
            tabButtonStyle={{
              height: 45,
            }}
          />

          <div className="company-home-report-header-right-container">
            {/* <CustomPopUp
              popupRef={dateRef}
              icon={
                selectedDate?.label === DateFilter.CUSTOM_DATE ? (
                  <div
                    className="report-drop-down"
                    style={{ width: 226 }}
                    onClick={() => {
                      setSelectedDate({
                        label: DateFilter.This_Week,
                        dateTime: {
                          startDate: new Date(
                            moment().startOf('week').toDate()
                          ),
                          endDate: new Date(moment().format('YYYY-MM-DD')),
                        },
                      });
                    }}
                  >
                    <span
                      className="company-home-selected-date-label"
                      style={theme.fontConfig.bold}
                    >
                      {`${moment(selectedDate?.dateTime.startDate).format(
                        'DD-MM-YY'
                      )} to ${moment(selectedDate?.dateTime.endDate).format(
                        'DD-MM-YY'
                      )}`}
                    </span>
                    <img
                      alt=""
                      width="12px"
                      height="6px"
                      style={{ position: 'absolute', right: '12px' }}
                      src={
                        openDateList ? SHARED_SVGS.UpIcon : SHARED_SVGS.DownIcon
                      }
                    />
                  </div>
                ) : (
                  <div className="report-drop-down">
                    <span
                      className="company-home-selected-date-label"
                      style={theme.fontConfig.bold}
                    >
                      {`${moment(selectedDate?.dateTime.startDate).format(
                        'DD-MM-YY'
                      )} to ${moment(selectedDate?.dateTime.endDate).format(
                        'DD-MM-YY'
                      )}`}
                    </span>
                    <img
                      alt=""
                      width="12px"
                      height="6px"
                      style={{ position: 'absolute', right: '12px' }}
                      src={
                        openDateList ? SHARED_SVGS.UpIcon : SHARED_SVGS.DownIcon
                      }
                    />
                  </div>
                )
              }
              open={openDateList}
              event="click"
              onOpen={() => setOpenDateList(true)}
              onClose={() => {
                setOpenDateList(false);
              }}
              arrow={false}
              color={theme.primary}
              position={['bottom center']}
              containerStyles={{ borderRadius: 10 }}
              content={
                selectedDate?.label === DateFilter.CUSTOM_DATE ? (
                  <DateRangeCalendar
                    closeDialog={() => {
                      popupRef.current?.close();
                      setOpenDateList(false);
                    }}
                    startDate={selectedDate.dateTime?.startDate}
                    endDate={selectedDate.dateTime?.endDate}
                    setDateSelectionRange={setDateSelectionRange}
                  />
                ) : (
                  <DateList
                    setSelectedDate={setSelectedDate}
                    setOpenDateList={setOpenDateList}
                    selectedDate={selectedDate}
                    tabIndex={tab}
                  />
                )
              }
            /> */}
            <DateDropdown
              selectedDate={selectedDate}
              setSelectedDate={setSelectedDate}
            />

            {tab === 0 && (
              <div className="campare-check-box-container ">
                <img
                  src={
                    compare
                      ? SHARED_SVGS.CheckBoxBlueSVG
                      : SHARED_SVGS.CheckBoxDefault
                  }
                  onClick={() => {
                    setCompare(!compare);
                  }}
                  className="campare-check-box-icon"
                  alt=""
                />
                <div
                  className="campare-check-box-text"
                  style={theme.fontConfig.regular}
                  onClick={() => {
                    setCompare(!compare);
                  }}
                >
                  Compare
                </div>
              </div>
            )}
          </div>
        </div>

        {tab === 1 && (
          <div className="company-home-report">
            <div className="company-home-report-header">
              <span
                className="company-home-report-title"
                style={{ ...theme.fontConfig.bold }}
              >
                Latest Activity
              </span>
            </div>
            <LatestActivityReport selectedDate={selectedDate} />
          </div>
        )}

        {tab === 0 ? (
          <>
            <BusinessMetrics selectedDate={selectedDate} compare={compare} />
            <ZoAICockpit selectedDate={selectedDate} compare={compare} />
            <SegmentAnalysis selectedDate={selectedDate} compare={compare} />
          </>
        ) : // <div className="company-home-report">
        //   <SalesTeamReport
        //     startDate={moment(dateRange?.startDate).format('yyyy-MM-DD')}
        //     endDate={moment(dateRange?.endDate).format('yyyy-MM-DD')}
        //   />
        // </div>

        // <div className="company-home-report">
        //   <div className="company-home-report-header">
        //     <span
        //       className="company-home-report-title"
        //       style={{ ...theme.fontConfig.bold }}
        //     >
        //       Daily Sale Report
        //     </span>
        //   </div>
        //   <DailySalesReport
        //     startDate={moment(dateRange?.startDate).format('yyyy-MM-DD')}
        //     endDate={moment(dateRange?.endDate).format('yyyy-MM-DD')}
        //   />
        // </div>

        // <div className="company-home-report">
        //   <TopAndBottomCustomers
        //     startDate={moment(dateRange?.startDate).format('yyyy-MM-DD')}
        //     endDate={moment(dateRange?.endDate).format('yyyy-MM-DD')}
        //   />
        // </div>

        // <div className="company-home-report">
        //   <TopAndBottomProducts
        //     startDate={moment(dateRange?.startDate).format('yyyy-MM-DD')}
        //     endDate={moment(dateRange?.endDate).format('yyyy-MM-DD')}
        //   />
        // </div>

        null}
      </Animated.ScrollView>
    </LinearGradient>
  );
};
