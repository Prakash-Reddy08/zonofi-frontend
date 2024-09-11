import React, { useContext, useState, useRef } from 'react';
import {
  SHARED_SVGS,
  ThemeContext,
  CFAReportsDateSelectionOptionsArray,
  DateFilter,
  globalStyles,
  CustomPopUp,
  colors,
} from '@zonofi/shared';
import WeekList from '../week-list/week-list';
import {
  DateSelectionRange,
  useAppSelector,
  useGetLoggedInUserType,
  useDownloadCfaReportsMutation,
  getPrincipalWorkspaceDetails,
  useOrderSummaryReportDownloadMutation,
  ListInputItemOptions,
  getSelectedFilterIds,
  getAppliedFilters,
} from '@zonofi/seller-rtk-store';
import { DateRangeCalendar } from '@zonofi/seller-design-system';
import moment from 'moment';
import './styles.scss';

interface ReportHeaderProps {
  dateSelectionRange: DateSelectionRange;
  lastUpdateAt: string;
  reportType: string;
  calendar: {
    open: boolean;
    setOpen: (state: boolean) => void;
    dateSelectionRange: { startDate: Date; endDate: Date };
    setDateSelectionRange: (val: { startDate: Date; endDate: Date }) => void;
  };
}

interface SelectedDate {
  label: DateFilter;
  dateTime: {
    startDate: Date;
    endDate: Date;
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
  calendar,
}) => {
  const { theme } = useContext(ThemeContext);
  const [openWeekList, setOpenWeekList] = useState(false);
  const currentUser = useAppSelector(useGetLoggedInUserType);
  const loggedInUserType = useGetLoggedInUserType();
  const sellerWorkspaceId = useAppSelector(
    getPrincipalWorkspaceDetails
  ).sellerId;
  const appliedFilters = useAppSelector(getAppliedFilters);
  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);
  const popupRef = useRef() as any;

  const [selectedDate, setSelectedDate] = useState<SelectedDate>(
    CFAReportsDateSelectionOptionsArray?.[3]
  );

  const [popup, setPopup] = useState(false);

  const [downloadCfaReports, downloadCfaReportsResponse] =
    useDownloadCfaReportsMutation();
  const [orderReportDownload, OrderReportDownloadResponse] =
    useOrderSummaryReportDownloadMutation();

  React.useEffect(() => {
    if (downloadCfaReportsResponse?.status === 'fulfilled') {
      const blob = new Blob([downloadCfaReportsResponse?.data], {
        type: 'text/csv',
      });
      const filename = `${
        loggedInUserType === 'principal' ? 'cfa' : 'customer'
      }_sales_order_report_from_${moment(
        dateSelectionRange.dateSelectionRange.startDate
      ).format('DD-MM-YYYY')}_to_${moment(
        dateSelectionRange.dateSelectionRange.endDate
      ).format('DD-MM-YYYY')}.csv`;
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      link.click();
      URL.revokeObjectURL(url);
    }
  }, [downloadCfaReportsResponse]);

  React.useEffect(() => {
    if (
      OrderReportDownloadResponse?.data &&
      OrderReportDownloadResponse?.isSuccess
    ) {
      const url = window.URL.createObjectURL(
        new Blob([OrderReportDownloadResponse?.data])
      );
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `order_report_from_${moment(
        dateSelectionRange.dateSelectionRange.startDate
      ).format('DD-MM-YYYY')}_to_${moment(
        dateSelectionRange.dateSelectionRange.endDate
      ).format('DD-MM-YYYY')}.pdf`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  }, [OrderReportDownloadResponse]);

  const getFetchDownloadApi = () => {
    const commomParams = {
      startDate: moment(dateSelectionRange?.dateSelectionRange?.startDate)
        .format('YYYY-MM-DD')
        .toString(),
      endDate: moment(dateSelectionRange?.dateSelectionRange?.endDate)
        .format('YYYY-MM-DD')
        .toString(),
      sellerWorkspaceId,
    };
    switch (reportType) {
      case 'CFA':
      case 'Customer':
        downloadCfaReports({
          ...commomParams,
          ...(loggedInUserType === 'principal'
            ? {
                cfaIds: getSelectedIds(ListInputItemOptions.cfaReports) ?? [],
              }
            : {
                inviteIds:
                  getSelectedIds(ListInputItemOptions.cfaCustomers) ?? [],
              }),
        });
        break;
      case 'Order':
        orderReportDownload({
          body: {
            ...commomParams,
          },
        });
        break;
      default:
        break;
    }
  };

  const truncatedDateString = lastUpdateAt?.split('.')?.[0];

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

  React.useEffect(() => {
    if (!(DateFilter.CUSTOM_DATE === selectedDate.label)) {
      dateSelectionRange.setDateSelectionRange(selectedDate.dateTime);
    }
  }, [selectedDate]);

  const style = {
    ...theme.fontConfig.regular,
    fontSize: '12px',
    color: '#091E42',
  };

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
        {`${reportType} Order Report`}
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
          {`Last updated at ${moment(truncatedDateString).format(
            'Do MMM, YYYY hh:mm:ss a'
          )}`}
        </div>
        {renderDropDown({
          open: openWeekList,
          value: <span style={style}>{selectedDate.label}</span>,
          onOpen: () => {
            setOpenWeekList(!openWeekList);
            if (selectedDate.label === DateFilter.CUSTOM_DATE) {
              setSelectedDate(CFAReportsDateSelectionOptionsArray[3]);
            }
          },
          optionList: (
            <WeekList
              setSelectedDate={(data) => {
                setSelectedDate(data);
                //@ts-ignore
                if (data?.label !== DateFilter.CUSTOM_DATE) {
                  popupRef.current?.close();
                }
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
            Download
          </span>
        </button>
      </div>
    </div>
  );
};

export default ReportHeader;
