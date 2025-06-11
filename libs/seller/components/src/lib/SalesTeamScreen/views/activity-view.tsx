import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { SalesTeamDatePicker } from '../components/sales-team-date-picker';
import moment from 'moment';
import TimeLine from './timeline';
import { isEmpty } from 'lodash';
import { GetString } from '@zonofi/zo-components';
import { UseActivityTabState, UseGoogleMapState } from '../hooks/modal';
import { SVGS } from '../../Assets';
import { List, ListSubheader } from '@mui/material';

interface ActivityViewProps {
  activityData: UseActivityTabState;
  mapData: UseGoogleMapState;
  visitId?: string;
}
export const ActivityView = (props: ActivityViewProps) => {
  const { theme } = useContext(ThemeContext);
  const { activityData, mapData, visitId } = props;
  const {
    startDate,
    endDate,
    userClockInData,
    incrementDate,
    getVisitData,
    decrementDate,
    VisitsRes,
    downloadSalesmenDetailsApi,
  } = activityData;

  const convertTo12Hour = (timeString) => {
    const date = new Date(timeString);
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    const year = date.getFullYear();

    let hours = date.getHours();
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12;

    return `${day}/${month}/${year} ${hours}:${minutes} ${ampm}`;
  };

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
            {`${moment(startDate).format('DD MMM YYYY')} - ${moment(
              endDate
            ).format('DD MMM YYYY')}`}
          </span>
          {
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
                style={{
                  cursor: 'pointer',
                  transform: 'rotate(180deg)',
                  color: 'red',
                }}
                width={'14px'}
                height={'14px'}
                onClick={() =>
                  !moment(startDate).isSame(moment(), 'day') && incrementDate()
                }
              />
            </>
          }
        </div>
        <div
          className="sales-detail-screen-download-activity"
          onClick={() => {
            downloadSalesmenDetailsApi();
          }}
        >
          <img alt="download" src={SHARED_SVGS.DownloadBlue} />
          <span
            style={{
              ...theme.fontConfig.semiBold,
              fontSize: '14px',
              color: '#32A7E8',
            }}
          >
            Download
          </span>
        </div>
      </div>
      <List
        className="sales-detail-screen-timeline-wrapper"
        sx={{
          position: 'relative',
          overflow: 'scroll',
          padding: '0px',
          '& ul': { padding: 0 },
        }}
      >
        {!isEmpty(VisitsRes) ? (
          VisitsRes?.map((data, index) => (
            <li>
              <ul>
                <ListSubheader className="user-activity-list-sub-header">
                  <div className="visited-card-date">
                    <div
                      style={{ width: '100%', border: '1px solid #DFE0E0' }}
                      data-date={moment(data?.tripData?.date).format(
                        'DD MMM YYYY'
                      )}
                    />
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
                      {moment(data?.tripData?.date).format('DD MMM YYYY')}
                    </span>
                    <div
                      style={{ width: '100%', border: '1px solid #DFE0E0' }}
                    />
                  </div>
                </ListSubheader>
                <div className="sales-detail-screen-timeline">
                  <TimeLine
                    mapData={mapData}
                    activityData={activityData}
                    clockinTime={
                      isEmpty(data.tripData?.clockintime)
                        ? '-'
                        : moment(data.tripData?.clockintime).format(
                            'DD/MM/YYYY hh:mm A'
                          )
                    }
                    clockOutTime={
                      isEmpty(data.tripData.clockouttime)
                        ? '-'
                        : moment(data.tripData?.clockouttime).format(
                            'DD/MM/YYYY hh:mm A'
                          )
                    }
                    visits={data?.visits}
                    visitId={visitId}
                  />
                </div>
              </ul>
            </li>
          ))
        ) : (
          <div className="visited-card-empty-view">
            <img alt="" src={SHARED_SVGS.LocationNotAvilable} />
            <GetString
              text="No clock in or checking to show"
              fontColor="#414854"
            />
          </div>
        )}
      </List>
    </div>
  );
};

export default React.memo(ActivityView);
