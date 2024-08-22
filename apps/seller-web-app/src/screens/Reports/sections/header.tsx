import React, { useContext, useState } from 'react';
import ReportDropDown from '../components/report-drop-down';
import {
  SHARED_SVGS,
  ThemeContext,
  CFAReportsDateSelectionOptionsArray,
  DateFilter,
  globalStyles,
} from '@zonofi/shared';
import './section.scss';
import '../components/components.scss';
import WeekList from '../components/week-list';
import {
  ReportsState,
  useAppSelector,
  useGetLoggedInUserType,
  useDownloadCfaReportsMutation,
  getPrincipalWorkspaceDetails,
  ListInputItemOptions,
  getSelectedFilterIds,
  getAppliedFilters,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';

interface HeaderProps {
  reportsData: ReportsState;
  setDateSelectionRange: React.Dispatch<
    React.SetStateAction<{
      startDate: Date;
      endDate: Date;
    }>
  >;
  lastUpdateAt: string;
}

interface SelectedDate {
  label: DateFilter;
  dateTime: {
    startDate: Date;
    endDate: Date;
  };
}

export const Header: React.FC<HeaderProps> = ({
  reportsData,
  setDateSelectionRange,
  lastUpdateAt,
}) => {
  const { theme } = useContext(ThemeContext);
  const [openTimeFrame, setOpenTimeFrame] = useState(false);
  const [openCfaList, setOpenCfaList] = useState(false);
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
        reportsData.dateSelectionRange.startDate
      ).format('DD-MM-YYYY')}_to_${moment(
        reportsData.dateSelectionRange.endDate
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

  const timeFrame = [
    { id: '1', name: 'Morning', value: '12am to 1pm' },
    { id: '2', name: 'Evening', value: '1pm to 12am' },
  ];

  const truncatedDateString = lastUpdateAt?.split('.')?.[0];


  // const TimeFrame = () => {
  //   return (
  //     <div className="option">
  //       {timeFrame.map((item) => (
  //         <div
  //           className="option-item"
  //           onClick={() => {
  //             reportsData?.setTimeFrame(item.name);
  //             setOpenTimeFrame(false);
  //           }}
  //         >
  //           <span
  //             style={{
  //               ...theme.fontConfig.regular,
  //               fontSize: '14px',
  //               color: '#414854',
  //             }}
  //           >
  //             {`${item.name} (${item.value})`}
  //           </span>
  //         </div>
  //       ))}
  //     </div>
  //   );
  // };

  React.useEffect(() => {
    setDateSelectionRange(selectedDate.dateTime);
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
        {/* <ReportDropDown
          open={openTimeFrame}
          width="150px"
          value={<span style={style}>{reportsData.timeFrame}</span>}
          onOpen={() => {
            setOpenTimeFrame(!openTimeFrame);
          }}
          optionList={<TimeFrame />}
        /> */}
        {/* <ReportDropDown
          open={openCfaList}
          value={<span style={style}>All CFa</span>}
          onOpen={() => {
            setOpenCfaList(!openCfaList);
          }}
          optionList={
            <AllCfaList
              reportsData={reportsData}
              cfaList={[]}
              onApplyClick={(options) => {
                reportsData?.setSelectedCfaList(options)
                setOpenCfaList(!openCfaList);
              }}
            />
          }
        /> */}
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

        <ReportDropDown
          open={openWeekList}
          value={<span style={style}>{selectedDate.label}</span>}
          onOpen={() => {
            setOpenWeekList(!openWeekList);
          }}
          optionList={
            <WeekList
              setSelectedDate={setSelectedDate}
              setOpenWeekList={setOpenWeekList}
              selectedDate={selectedDate}
            />
          }
        />

        <button
          className="download-button"
          onClick={() => {
            downloadCfaReports({
              endDate: moment(reportsData?.dateSelectionRange?.endDate)
                .format('YYYY-MM-DD')
                .toString(),
              startDate: moment(reportsData?.dateSelectionRange?.startDate)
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

export default Header;
