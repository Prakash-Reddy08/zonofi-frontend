import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { DateRangeCalendar } from '@zonofi/seller-design-system';
import { ScreenNameEnums } from '@zonofi/seller-rtk-store';
import {
  CustomPopUp,
  DateFilter,
  ReportsDateDefaultOptionsArray,
  SHARED_SVGS,
  ThemeContext,
} from '@zonofi/shared';
import WeekList from '../week-list/week-list';
import moment from 'moment';
import { GetString } from '@zonofi/zo-components';
import { useUserViewPreferenceUtils } from '@zonofi/seller-utilities';

interface SelectedDate {
  label: DateFilter;
  dateTime: {
    startDate: Date;
    endDate: Date;
  };
}

export const ReportHeaderDateDropdown: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const popupRef = useRef() as any;

  const [popup, setPopup] = useState(false);
  const [openDateSelectedDropdown, setOpenDateSelectedDropdown] =
    useState(false);
  const { userViewPreference, updatePreferences, getPreferences } =
    useUserViewPreferenceUtils(ScreenNameEnums.REPORTS_SCREEN);

  const { startDate, endDate } = useMemo(() => {
    const { startDate, endDate } = userViewPreference?.dateRange || {};
    return {
      startDate: startDate
        ? new Date(startDate)
        : new Date(moment().startOf('week').toDate()),
      endDate: endDate
        ? new Date(endDate)
        : new Date(moment().format('YYYY-MM-DD')),
    };
  }, [userViewPreference]);
  useEffect(() => {
    getPreferences();
  }, []);
  const getSelectedRangeFromDateRange = () => {
    return (
      ReportsDateDefaultOptionsArray?.filter(
        (item) =>
          item?.dateTime?.startDate === startDate &&
          item?.dateTime?.endDate === endDate
      )?.[0] || {
        label: DateFilter.CUSTOM_DATE,
        dateTime: {
          startDate: startDate,
          endDate: endDate,
        },
      }
    );
  };

  const [selectedDate, setSelectedDate] = useState<SelectedDate>(
    getSelectedRangeFromDateRange()
  );

  const setDateSelectionRange = (val: { startDate: Date; endDate: Date }) => {
    // dispatch(
    //   updateEpochTimeWithScreen({
    //     startDate: val?.startDate,
    //     endDate: val?.endDate,
    //     screen: EpochScreenType.REPORT,
    //   })
    // );
    updatePreferences({
      dateRange: {
        startDate: val?.startDate.toString(),
        endDate: val?.endDate.toString(),
      },
    });
  };

  const onSelectDateRangeFromDropdown = (data: SelectedDate) => {
    setSelectedDate(data);
    if (data?.label !== DateFilter.CUSTOM_DATE) {
      popupRef.current?.close();
    }
  };

  useEffect(() => {
    if (selectedDate?.label !== DateFilter.CUSTOM_DATE) {
      setDateSelectionRange(selectedDate?.dateTime);
    }
  }, [selectedDate]);

  return (
    <CustomPopUp
      open={popup}
      popupRef={popupRef}
      onOpen={() => setPopup(true)}
      onClose={() => setPopup(false)}
      icon={
        selectedDate?.label === DateFilter.CUSTOM_DATE ? (
          <div
            className="report-header-date-drop-down"
            style={{ width: 'auto' }}
            onClick={() => {
              setSelectedDate({
                label: DateFilter.This_Week,
                dateTime: {
                  startDate: new Date(moment().startOf('week').toDate()),
                  endDate: new Date(moment().format('YYYY-MM-DD')),
                },
              });
            }}
          >
            <img
              src={SHARED_SVGS.CalendarFaded}
              style={{ height: 16, width: 16, marginRight: 10 }}
            />
            <GetString
              text={`${moment(startDate).format('DD MMM')} - ${moment(
                endDate
              ).format('DD MMM YYYY')}`}
            />
            <img
              alt=""
              width="12px"
              height="6px"
              style={{ marginLeft: 8 }}
              src={
                openDateSelectedDropdown
                  ? SHARED_SVGS.UpIcon
                  : SHARED_SVGS.DownIcon
              }
            />
          </div>
        ) : (
          <div className="report-header-date-drop-down">
            <img
              src={SHARED_SVGS.CalendarFaded}
              style={{ height: 16, width: 16, marginRight: 10 }}
            />
            <GetString
              text={`${selectedDate?.label} (${moment(startDate).format(
                'DD MMM'
              )} - ${moment(endDate).format('DD MMM YYYY')})`}
            />
            <img
              alt=""
              width="12px"
              height="6px"
              style={{ marginLeft: 8 }}
              src={
                openDateSelectedDropdown
                  ? SHARED_SVGS.UpIcon
                  : SHARED_SVGS.DownIcon
              }
            />
          </div>
        )
      }
      iconStyles={{}}
      event="click"
      arrow={false}
      position={['bottom center', 'bottom center']}
      content={
        selectedDate?.label === DateFilter.CUSTOM_DATE ? (
          <DateRangeCalendar
            closeDialog={() => {
              popupRef.current?.close();
            }}
            startDate={startDate}
            endDate={endDate}
            setDateSelectionRange={setDateSelectionRange}
          />
        ) : (
          <WeekList
            selectedDate={selectedDate}
            setSelectedDate={onSelectDateRangeFromDropdown}
            setOpenWeekList={setOpenDateSelectedDropdown}
          />
        )
      }
    />
  );
};
