import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { useActivityTab } from '../hooks/useActivityTab';
import { SalesTeamDatePicker } from '../components/sales-team-date-picker';
import { SVGS } from '@zonofi/seller-components';
import moment from 'moment';
import TimeLine from './timeline';
import { isEmpty } from 'lodash';
import { GetString } from '@zonofi/ui-components';

export const ActivityView = () => {
  const { theme } = useContext(ThemeContext);

  const {
    isSameDate,
    startDate,
    endDate,
    userClockInData,
    userVisitActivity,
    activitiydata,
    incrementDate,
    getVisitData,
    decrementDate,
  } = useActivityTab();
  return (
    <div className="sales-detail-screen-activity-view">
      <div className="sales-detail-screen-activity-header">
        <div className="sales-detail-screen-date-activity">
          <SalesTeamDatePicker />
          <span
            style={{
              ...theme.fontConfig.semiBold,
              fontSize: '14px',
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
                onClick={() => decrementDate()}
              />
              <img
                alt="right"
                src={SVGS.BackArrowLT}
                style={{ cursor: 'pointer', transform: 'rotate(180deg)' }}
                width={'14px'}
                height={'14px'}
                onClick={() => incrementDate()}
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
      <div className="sales-detail-screen-timeline-wrapper">
        {!isEmpty(userClockInData) ? (
          userClockInData.map((data) => (
            <>
              <div className="visited-card-date">
                <div style={{ width: '100%', border: '1px solid #DFE0E0' }} />
                <span
                  style={{
                    ...theme.fontConfig.semiBold,
                    fontSize: '12px',
                    color: '#808285',
                    whiteSpace: 'nowrap',
                    padding: '4px 12px',
                    backgroundColor: '#FFFFFF',
                    borderRadius: '24px',
                  }}
                >
                  {moment(data.date).format('DD MMM YYYY')}
                </span>
                <div style={{ width: '100%', border: '1px solid #DFE0E0' }} />
              </div>
              <div className="sales-detail-screen-timeline">
                <TimeLine
                  clockinTime={
                    isEmpty(data.dayActivity[0].clockIn)
                      ? '-'
                      : moment(data.dayActivity[0].clockIn, 'HH:mm:ss').format(
                          'hh:mm A'
                        )
                  }
                  clockOutTime={
                    isEmpty(data.dayActivity[0].clockOut)
                      ? '-'
                      : moment(data.dayActivity[0].clockOut, 'HH:mm:ss').format(
                          'hh:mm A'
                        )
                  }
                  visits={getVisitData(data.date)}
                />{' '}
              </div>
            </>
          ))
        ) : (
          <div className="visited-card-empty-view">
            <GetString
              text="No clock in or checking to show"
              fontColor="#414854"
            />
          </div>
        )}
      </div>
    </div>
  );
};
