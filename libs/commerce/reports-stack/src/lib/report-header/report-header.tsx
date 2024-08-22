import React, { useContext, useState } from 'react';
import {
  SHARED_SVGS,
  ThemeContext,
  CFAReportsDateSelectionOptionsArray,
  DateFilter,
  globalStyles,
} from '@zonofi/shared';
import './styles.scss';
import '../components/components.scss';
import WeekList from '../week-list/week-list';
import {
  DateSelectionRange,
  useAppSelector,
  useGetLoggedInUserType,
  useDownloadCfaReportsMutation,
  getPrincipalWorkspaceDetails,
  ListInputItemOptions,
  getSelectedFilterIds,
  getAppliedFilters,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';

interface ReportHeaderProps {
  dateSelectionRange: DateSelectionRange;
  lastUpdateAt: string;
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

  const [selectedDate, setSelectedDate] = useState<SelectedDate>(
    CFAReportsDateSelectionOptionsArray?.[3]
  );

  const [downloadCfaReports, downloadCfaReportsResponse] =
    useDownloadCfaReportsMutation();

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

  const getUser = () => {
    switch (currentUser) {
      case 'cfa':
        return 'CFA';
      case 'principal':
        return 'Seller';
      default:
        break;
    }
    return '';
  };

  const truncatedDateString = lastUpdateAt?.split('.')?.[0];

  const renderDropDown = (data: ReportDropDownProps) => {
    return (
      <div style={{ position: 'relative' }}>
        <div
          className="report-drop-down"
          style={{ width: data?.width ?? '226px' }}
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
        {data?.open && data?.optionList}
      </div>
    );
  };

  React.useEffect(() => {
    dateSelectionRange.setDateSelectionRange(selectedDate.dateTime);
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
        {`${getUser()} Order Report`}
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
          },
          optionList: (
            <WeekList
              setSelectedDate={setSelectedDate}
              setOpenWeekList={setOpenWeekList}
              selectedDate={selectedDate}
            />
          ),
        })}

        <button
          className="download-button"
          onClick={() => {
            downloadCfaReports({
              endDate: moment(dateSelectionRange?.dateSelectionRange?.endDate)
                .format('YYYY-MM-DD')
                .toString(),
              startDate: moment(dateSelectionRange?.dateSelectionRange?.startDate)
                .format('YYYY-MM-DD')
                .toString(),
              isSeller: loggedInUserType === 'principal' ? true : false,
              sellerWorkspaceId,
              ...(loggedInUserType === 'principal'
                ? {
                    cfaIds:
                      getSelectedIds(ListInputItemOptions.cfaReports) ?? [],
                  }
                : {
                    inviteIds:
                      getSelectedIds(ListInputItemOptions.cfaCustomers) ?? [],
                  }),
            });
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
