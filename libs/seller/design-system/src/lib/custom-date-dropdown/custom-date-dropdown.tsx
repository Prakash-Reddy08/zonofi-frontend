import React, { useContext, useEffect, useRef, useState } from 'react';

import {
  EpochScreenType,
  dispatch,
  getEpochRangeWithScreen,
  updateEpochTimeWithScreen,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  CustomPopUp,
  DateFilter,
  ReportsDateDefaultOptionsArray,
  SHARED_SVGS,
  ThemeContext,
} from '@zonofi/shared';
import { DateRangeCalendar } from '../data-range-calendar/data-range-calendar';

import WeekList from './week-list';
import moment from 'moment';
import { GetString } from '@zonofi/zo-components';
import './styles.scss';

interface SelectedDate {
  label: DateFilter;
  dateTime: {
    startDate: Date;
    endDate: Date;
  };
}
interface CustomDateDropdownProps {
  epochScreenType: EpochScreenType;
  background?: 'shaded' | 'white';
}

export const CustomDateDropdown: React.FC<CustomDateDropdownProps> = ({
  epochScreenType,
  background = 'white',
}) => {
  const { theme } = useContext(ThemeContext);
  const popupRef = useRef() as any;
  const [showDropdown, setShowDropdown] = useState(true);

  const [popup, setPopup] = useState(false);
  const [openDateSelectedDropdown, setOpenDateSelectedDropdown] =
    useState(false);

  const { startDate, endDate } = useAppSelector(
    getEpochRangeWithScreen(epochScreenType)
  );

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
    dispatch(
      updateEpochTimeWithScreen({
        startDate: val?.startDate,
        endDate: val?.endDate,
        screen: epochScreenType,
      })
    );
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
      // onOpen={() => setPopup(true)}
      // onClose={() => setPopup(false)}
      onOpen={() => {
        setPopup(true);
        setOpenDateSelectedDropdown(true);
      }}
      onClose={() => {
        setPopup(false);
        setOpenDateSelectedDropdown(false);
      }}
      icon={
        selectedDate?.label === DateFilter.CUSTOM_DATE ? (
          <div
            className={`custom-date-drop-down ${popup ? 'active' : ''}`}
            style={{
              cursor: 'pointer',
              width: 'auto',
              backgroundColor: background === 'white' ? '#fff' : '#F5F5F5',
            }}
            onClick={() => {
              setShowDropdown(true);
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
              style={{
                height: 16,
                width: 16,
                // marginRight: 10
              }}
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
              // style={{ marginLeft: 8 }}
              src={
                openDateSelectedDropdown
                  ? SHARED_SVGS.UpIcon
                  : SHARED_SVGS.DownIcon
              }
            />
          </div>
        ) : (
          <div
            className={`custom-date-drop-down ${popup ? 'active' : ''}`}
            style={{
              cursor: 'pointer',
              backgroundColor: background === 'white' ? '#fff' : '#F5F5F5',
            }}
            onClick={() => {
              if (selectedDate?.label === DateFilter.CUSTOM_DATE) {
                setShowDropdown(false);
              }
            }}
          >
            <img
              src={SHARED_SVGS.CalendarFaded}
              style={{
                height: 16,
                width: 16,
                // marginRight: 10,
              }}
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
              // style={{ marginLeft: 8 }}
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
      position={[
        selectedDate?.label === DateFilter.CUSTOM_DATE || !showDropdown
          ? 'right bottom'
          : 'right bottom',
      ]}
      content={
        selectedDate?.label === DateFilter.CUSTOM_DATE || !showDropdown ? (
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
