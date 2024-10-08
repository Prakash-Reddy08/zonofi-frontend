import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { useActivityTab } from '../hooks/useActivityTab';
import { SalesTeamDatePicker } from '../components/sales-team-date-picker';
import { SVGS } from '@zonofi/seller-components';
import moment from 'moment';
import { TimeLine } from './timeline';

export const ActivityView = () => {
  const { theme } = useContext(ThemeContext);

  const { isSameDate, startDate, endDate, activitiydata,incrementDate, decrementDate } =
    useActivityTab();
  return (
    <div className="sales-detail-screen-activity-view">
      <div className="sales-detail-screen-activity-header">
        <div className="sales-detail-screen-date-activity">
          <SalesTeamDatePicker />
          <span
            style={{
              ...theme.fontConfig.semiBold,
              fontSize: '16px',
              color: '#414854',
            }}
          >
            {`${moment(startDate).format('DD MMM YYYY')} ${
              !isSameDate ? '- ' + moment(endDate).format('DD MMM YYYY') : ''
            }`}
          </span>
          {isSameDate && (
            <>
              <img
                alt="left"
                src={SVGS.BackArrowLT}
                style={{ cursor: 'pointer' }}
                width={'14px'}
                height={'14px'}
                onClick={decrementDate}
              />
              <img
                alt="right"
                src={SVGS.BackArrowLT}
                style={{ cursor: 'pointer', transform: 'rotate(180deg)' }}
                width={'14px'}
                height={'14px'}
                onClick={incrementDate}
              />
            </>
          )}
        </div>

        <div className="sales-detail-screen-download-activity">
          <img alt="download" src={SHARED_SVGS.DownloadBlue} />
          <span
            style={{
              ...theme.fontConfig.semiBold,
              fontSize: '14px',
              color: '#32A7E8',
              cursor: 'pointer',
            }}
          >
            Download
          </span>
        </div>
      </div>
      <TimeLine visits={activitiydata.data[0].visits}/>
    </div>
  );
};
