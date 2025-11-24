import {
  ThemeContext,
  NewSwitchTabs,
  SHARED_SVGS,
  DateFilter,
  SelectedDateRange,
  getDateFilter,
} from '@zonofi/shared';
import React, { useContext, useEffect, useRef, useState } from 'react';
import { Animated } from 'react-native';
import { TopHeader } from '../TopHeader/TopHeader';
import { LatestActivityReport } from '../LatestActivityReport/LatestActivityReport';
import './CompanyHome.scss';
import { BusinessMetrics } from '../BusinessMetrics/BusinessMetrics';
import { ZoAICockpit } from '../ZoAiCockpit/ZoAiCockpit';
import { SegmentAnalysis } from '../SegmentAnalysis/SegmentAnalysis';
import { DateDropdown } from '../DateDropdown/date-dropdown';
import {
  EpochScreenType,
  getEpochRangeWithScreen,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

export const CompanyHome: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const selectedDateRange = useAppSelector(
    getEpochRangeWithScreen(EpochScreenType.HOME)
  );
  const scrollPosition = useRef(new Animated.Value(0)).current;

  const dateRef = useRef(null);

  const [scrolled, setScrolled] = useState(false);
  const [isDateDropdownOpen, setIsDateDropdownOpen] = useState<boolean>(false);
  const [compare, setCompare] = useState<boolean>(true);
  const [tab, setTab] = useState(0);
  const [selectedDate, setSelectedDate] = useState<SelectedDateRange>({
    label: getDateFilter(
      selectedDateRange.startDate,
      selectedDateRange.endDate
    ),
    range: () => ({
      startDate: selectedDateRange.startDate,
      endDate: selectedDateRange.endDate,
      key: 'selection',
      label: DateFilter.This_Week,
    }),
  });
  const tabs = [
    { tabName: 'Dashboard', tabIcon: null },
    { tabName: 'Day Book', tabIcon: null },
    // { tabName: 'ZoAnalyser', tabIcon: null },
  ];
  console.log(
    'dateFilter',
    getDateFilter(selectedDateRange.startDate, selectedDateRange.endDate)
  );

  useEffect(() => {
    setSelectedDate({
      label: getDateFilter(
        selectedDateRange.startDate,
        selectedDateRange.endDate
      ),
      range: () => ({
        startDate: selectedDateRange.startDate,
        endDate: selectedDateRange.endDate,
        key: 'selection',
        label: DateFilter.This_Week,
      }),
    });
  }, [tab]);

  useEffect(() => {
    const handleMouseClickOutside = (event: MouseEvent) => {
      if (dateRef.current && !dateRef.current.contains(event.target as Node)) {
        setIsDateDropdownOpen(false);
      }
    };

    if (isDateDropdownOpen) {
      document.addEventListener('mousedown', handleMouseClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleMouseClickOutside);
    };
  }, [isDateDropdownOpen]);

  scrollPosition.addListener(({ value }) => {
    if (value === 0) {
      console.log('scrollPosition value: ', value);
      setScrolled(false);
    } else {
      console.log('scrollPosition value: ', value);
      setScrolled(true);
    }
  });

  console.log('scrolled: ', scrolled);

  return (
    <div className="company-home">
      <TopHeader scrollPosition={scrollPosition} />
      <Animated.ScrollView
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollPosition } } }],
          {
            useNativeDriver: false,
          }
        )}
        contentInsetAdjustmentBehavior="automatic"
      >
        <div
          className={`company-home-report-header ${
            scrolled ? 'company-home-report-header-sticky' : ''
          }`}
        >
          <NewSwitchTabs
            tabs={tabs}
            selectedTab={tab}
            setSelectedTab={setTab}
            tabButtonStyle={{
              height: 45,
            }}
            tabButtonContainerStyles={{
              paddingLeft: '0px !important',
              paddingRight: '0px !important',
              borderBottom: '1px solid #bfbfbf',
            }}
          />

          <div className="company-home-report-header-right-container">
            <DateDropdown
              popupRef={dateRef}
              isDropdownOpen={isDateDropdownOpen}
              setIsDropdownOpen={setIsDateDropdownOpen}
              selectedDate={selectedDate}
              setSelectedDate={setSelectedDate}
            />

            {tab === 0 && (
              <div className="campare-check-box-container ">
                <img
                  src={
                    compare
                      ? SHARED_SVGS.CheckedCheckboxNew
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
            <span
              className="company-home-report-title"
              style={{ ...theme.fontConfig.bold }}
            >
              Latest Activity
            </span>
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
    </div>
  );
};
