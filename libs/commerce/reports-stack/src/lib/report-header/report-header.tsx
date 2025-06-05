import React, { useContext } from 'react';
import {
  CustomSvg,
  SHARED_SVGS,
  ThemeContext,
  globalStyles,
} from '@zonofi/shared';
import moment from 'moment';
import { useReportDownloadHook } from '../report-download-hook/report-download-hook';
import './styles.scss';
import { ReportType } from '../../model';
import { isEmpty } from 'lodash';
import { ReportHeaderDateDropdown } from './report-header-date-dropdown';
import Icon from 'react-native-easy-icon';
import { useLocation, useNavigate } from 'react-router-dom';

interface ReportHeaderProps {
  lastUpdateAt: string;
  reportType: ReportType;
  reportHeadingLabel: string;
  sortDirection?: string;
  sortBy?: string;
  pageNo?: number;
  pageSize?: number;
  isSalesMemberDetails?: boolean;
  totalRecords?: number;
  isBackEnabled?: boolean;
  isCalendarHidden?: boolean;
}

export const ReportHeader: React.FC<ReportHeaderProps> = ({
  lastUpdateAt,
  reportType,
  reportHeadingLabel,
  sortDirection,
  sortBy,
  pageNo,
  pageSize,
  isSalesMemberDetails,
  totalRecords,
  isBackEnabled = false,
  isCalendarHidden = false,
}) => {
  const { theme } = useContext(ThemeContext);
  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(location.search);
  const salesMemberName = searchParams.get('name');
  const { getFetchDownloadApi, isDownloading } = useReportDownloadHook({
    reportType,
    sortDirection,
    sortBy,
    pageNo,
    pageSize,
    totalRecords,
  });

  return (
    <div
      className="header"
      style={
        isSalesMemberDetails
          ? {
              backgroundColor: '#fff',
              padding: '10px 15px',
              borderRadius: 4,
            }
          : {}
      }
    >
      <span
        style={{
          ...theme.fontConfig.semiBold,
          fontSize: '20px',
          color: '#1D1D22',
          alignSelf: 'center',
          display: 'flex',
          lineHeight: 1,
          gap: isBackEnabled ? 8 : 5,
          alignItems: 'center',
        }}
      >
        {isBackEnabled && (
          <img
            src={SHARED_SVGS.LeftArrowIcon}
            alt=""
            onClick={() => navigate(-1)}
            className="report-header-back-btn"
          />
        )}
        <span
          style={{
            ...theme.fontConfig.semiBold,
            fontSize: '20px',
            color: '#1D1D22',
            alignSelf: 'center',
            display: 'flex',
            textDecoration: isSalesMemberDetails ? 'underline' : 'none',
            cursor: 'pointer',
          }}
          onClick={() => {
            isSalesMemberDetails && navigate(-1);
          }}
        >
          {' '}
          {reportHeadingLabel}
        </span>
        {isSalesMemberDetails && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <Icon
              type="entypo"
              name="chevron-thin-right"
              color={'#1D1D22'}
              size={16}
            />
            <span
              style={{
                ...theme.fontConfig.semiBold,
                fontSize: '20px',
                color: '#1D1D22',
                alignSelf: 'center',
                display: 'flex',
              }}
            >
              {salesMemberName}
            </span>
          </div>
        )}
      </span>
      {!isSalesMemberDetails && (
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
          {!isCalendarHidden && <ReportHeaderDateDropdown />}
          <button
            className="download-button"
            onClick={() => {
              getFetchDownloadApi();
            }}
          >
            <CustomSvg
              svg={SHARED_SVGS.DownloadComponent}
              height={16}
              width={16}
              colors={{
                fill: '#fff',
              }}
            />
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
      )}
    </div>
  );
};

export default ReportHeader;
