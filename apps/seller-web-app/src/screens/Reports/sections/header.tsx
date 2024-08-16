import React, { useContext, useState } from 'react';
import ReportDropDown from '../components/report-drop-down';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import './section.scss';
import '../components/components.scss';
import AllCfaList from '../components/all-cfa-list';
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
}
export const Header: React.FC<HeaderProps> = ({ reportsData }) => {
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

  const [downloadCfaReports, downloadCfaReportsResponse] =
    useDownloadCfaReportsMutation();


  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);

  React.useEffect(() => {
    if (
      downloadCfaReportsResponse?.isSuccess &&
      downloadCfaReportsResponse?.data
    ) {
      const blob = new Blob([downloadCfaReportsResponse?.data], {
        type: 'text/csv',
      });
      const filename = `${'dsnjc'}.csv`;
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      link.click();
      URL.revokeObjectURL(url);
    }
  }, []);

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

  const TimeFrame = () => {
    return (
      <div className="option">
        {timeFrame.map((item) => (
          <div
            className="option-item"
            onClick={() => {
              reportsData?.setTimeFrame(item.name);
              setOpenTimeFrame(false);
            }}
          >
            <span
              style={{
                ...theme.fontConfig.regular,
                fontSize: '14px',
                color: '#414854',
              }}
            >
              {`${item.name} (${item.value})`}
            </span>
          </div>
        ))}
      </div>
    );
  };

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
        <ReportDropDown
          open={openWeekList}
          value={<span style={style}>Today</span>}
          onOpen={() => {
            setOpenWeekList(!openWeekList);
          }}
          optionList={<WeekList />}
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
              sellerWorkspaceId,
              ...(loggedInUserType === 'principal'
                ? {
                    cfaIds: getSelectedIds(ListInputItemOptions.cfa) ?? [],
                  }
                : { inviteIds: [] }),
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
