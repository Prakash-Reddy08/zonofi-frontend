import React, { useContext } from 'react';
import {
  SHARED_SVGS,
  ThemeContext,
  DateFilter,
  globalStyles,
  CustomPopUp,
} from '@zonofi/shared';
import WeekList from '../week-list/week-list';
import { DateSelectionRange } from '@zonofi/seller-rtk-store';
import { DateRangeCalendar } from '@zonofi/seller-design-system';
import moment from 'moment';
import { useReportDownloadHook } from '../report-download-hook/report-download-hook';
import './styles.scss';
import { ReportType } from '../../model';
import { isEmpty } from 'lodash';

interface ReportHeaderProps {
  dateSelectionRange: DateSelectionRange;
  lastUpdateAt: string;
  reportType: ReportType;
  reportHeadingLabel: string;
  sortDirection?: string;
  sortBy?: string;
  pageSize?: number;
  calendar: {
    open: boolean;
    setOpen: (state: boolean) => void;
    dateSelectionRange: { startDate: Date; endDate: Date };
    setDateSelectionRange: (val: { startDate: Date; endDate: Date }) => void;
  };
}

interface ReportDropDownProps {
  width?: string;
  open: boolean;
  onOpen: () => void;
  value: React.JSX.Element;
  optionList: React.JSX.Element;
}

export const ReportHeader: React.FC<ReportHeaderProps> = ({
  dateSelectionRange,
  lastUpdateAt,
  reportType,
  reportHeadingLabel,
  calendar,
  sortDirection,
  sortBy,
  pageSize,
}) => {
  const { theme } = useContext(ThemeContext);

  const {
    popup,
    setPopup,
    onOpenWeekDropDown,
    onOpenWeekList,
    getFetchDownloadApi,
    popupRef,
    openWeekList,
    setOpenWeekList,
    selectedDate,
    isDownloading,
  } = useReportDownloadHook({
    dateSelectionRange,
    reportType,
    sortDirection,
    sortBy,
    pageSize,
  });

  const renderDropDown = (data: ReportDropDownProps) => {
    return (
      <CustomPopUp
        open={popup}
        popupRef={popupRef}
        onOpen={() => setPopup(true)}
        onClose={() => setPopup(false)}
        icon={
          <div
            className="report-drop-down"
            style={{ width: data?.width ?? 226 }}
            onClick={() => data?.onOpen()}
          >
            {data?.value}
            <img
              alt=""
              width="12px"
              height="6px"
              style={{ position: 'absolute', right: '12px' }}
              src={data?.open ? SHARED_SVGS.UpIcon : SHARED_SVGS.DownIcon}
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
                calendar.setOpen(false);
                popupRef.current?.close();
              }}
              startDate={calendar.dateSelectionRange?.startDate}
              endDate={calendar.dateSelectionRange?.endDate}
              setDateSelectionRange={calendar.setDateSelectionRange}
            />
          ) : (
            data?.optionList
          )
        }
      />
    );
  };

  const style = {
    ...theme.fontConfig.regular,
    fontSize: '12px',
    color: '#091E42',
  };

  console.log('lastUpdateAt: ', lastUpdateAt);

  return (
    <div className="header">
      <span
        style={{
          ...theme.fontConfig.semiBold,
          fontSize: '20px',
          color: '#1D1D22',
          alignSelf: 'center',
        }}
      >
        {reportHeadingLabel}
      </span>
      <div className="header-left">
        <div
          style={{
            ...theme.fontConfig.semiBold,
            color: '#808285',
            ...globalStyles.mL14,
            ...globalStyles.font12,
          }}
        >
          {!isEmpty(lastUpdateAt)
            ? `Last updated at ${moment(lastUpdateAt?.split('.')?.[0]).format(
                'Do MMM, YYYY hh:mm:ss a'
              )}`
            : ''}
        </div>
        {renderDropDown({
          open: openWeekList,
          value: <span style={style}>{selectedDate.label}</span>,
          onOpen: () => {
            onOpenWeekDropDown();
          },
          optionList: (
            <WeekList
              setSelectedDate={(data) => {
                //@ts-ignore
                onOpenWeekList(data);
              }}
              setOpenWeekList={setOpenWeekList}
              selectedDate={selectedDate}
            />
          ),
        })}

        <button
          className="download-button"
          onClick={() => {
            getFetchDownloadApi();
          }}
        >
          <img alt="download" src={SHARED_SVGS.Download} />
          <span
            style={{
              ...theme.fontConfig.semiBold,
              fontSize: '14px',
              color: '#FFFFFF',
            }}
          >
            {isDownloading ? 'Please Wait...' : 'Download'}
          </span>
        </button>
      </div>
    </div>
  );
};

export default ReportHeader;
