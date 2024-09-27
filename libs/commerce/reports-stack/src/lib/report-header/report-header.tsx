import React, { useContext } from 'react';
import { SHARED_SVGS, ThemeContext, globalStyles } from '@zonofi/shared';
import moment from 'moment';
import { useReportDownloadHook } from '../report-download-hook/report-download-hook';
import './styles.scss';
import { ReportType } from '../../model';
import { isEmpty } from 'lodash';
import { ReportHeaderDateDropdown } from './report-header-date-dropdown';

interface ReportHeaderProps {
  lastUpdateAt: string;
  reportType: ReportType;
  reportHeadingLabel: string;
  sortDirection?: string;
  sortBy?: string;
  pageSize?: number;
}

export const ReportHeader: React.FC<ReportHeaderProps> = ({
  lastUpdateAt,
  reportType,
  reportHeadingLabel,
  sortDirection,
  sortBy,
  pageSize,
}) => {
  const { theme } = useContext(ThemeContext);

  const { getFetchDownloadApi, isDownloading } = useReportDownloadHook({
    reportType,
    sortDirection,
    sortBy,
    pageSize,
  });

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
        <ReportHeaderDateDropdown />
        {/* <button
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
        </button> */}
      </div>
    </div>
  );
};

export default ReportHeader;
