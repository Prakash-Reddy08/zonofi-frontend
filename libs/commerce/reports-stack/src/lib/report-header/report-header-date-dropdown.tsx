import React, { useContext, useEffect, useRef, useState } from 'react';
import { DateRangeCalendar } from '@zonofi/seller-design-system';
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
import WeekList from '../week-list/week-list';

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

  const { startDate, endDate } = useAppSelector(
    getEpochRangeWithScreen(EpochScreenType.REPORT)
  );

  const getSelectedRangeFromDateRange = () => {
    return (
      ReportsDateDefaultOptionsArray?.filter(
        (item) =>
          item?.dateTime?.startDate === startDate &&
          item?.dateTime?.endDate === endDate
      )?.[0] || ReportsDateDefaultOptionsArray?.[3]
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
        screen: EpochScreenType.REPORT,
      })
    );
  };

  const onOpenWeekDropDown = () => {
    setOpenDateSelectedDropdown(!openDateSelectedDropdown);
    if (selectedDate.label === DateFilter.CUSTOM_DATE) {
      setSelectedDate(ReportsDateDefaultOptionsArray[3]);
    }
  };

  const onSelectDateRangeFromDropdown = (data: SelectedDate) => {
    setSelectedDate(data);
    if (data?.label !== DateFilter.CUSTOM_DATE) {
      popupRef.current?.close();
    }
  };

  useEffect(() => {
    if (selectedDate.label !== DateFilter.CUSTOM_DATE) {
      setDateSelectionRange(selectedDate.dateTime);
    }
  }, [selectedDate]);

  return (
    <CustomPopUp
      open={popup}
      popupRef={popupRef}
      onOpen={() => setPopup(true)}
      onClose={() => setPopup(false)}
      icon={
        <div
          className="report-drop-down"
          style={{ width: 226 }}
          onClick={onOpenWeekDropDown}
        >
          <span
            style={{
              ...theme.fontConfig.regular,
              fontSize: '12px',
              color: '#091E42',
            }}
          >
            {selectedDate.label}
          </span>
          <img
            alt=""
            width="12px"
            height="6px"
            style={{ position: 'absolute', right: '12px' }}
            src={
              openDateSelectedDropdown
                ? SHARED_SVGS.UpIcon
                : SHARED_SVGS.DownIcon
            }
          />
        </div>
      }
      iconStyles={{}}
      event="click"
      arrow={false}
      position={['bottom center', 'bottom center']}
      content={
        selectedDate.label === DateFilter.CUSTOM_DATE ? (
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
