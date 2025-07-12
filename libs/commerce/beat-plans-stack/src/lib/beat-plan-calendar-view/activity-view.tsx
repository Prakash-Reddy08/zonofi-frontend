import { SHARED_SVGS } from '@zonofi/shared';
import React from 'react';
import moment from 'moment';
import TimeLine from './timeline';
import { isEmpty } from 'lodash';
import { GetString } from '@zonofi/zo-components';
import { UseActivityTabState, UseGoogleMapState } from './modal';
import { List, ListSubheader } from '@mui/material';
import './activity-view.scss';
import _ from 'lodash';

interface ActivityViewProps {
  activityData: UseActivityTabState;
  mapData: UseGoogleMapState;
  visitId?: string;
}
export const ActivityView = (props: ActivityViewProps) => {
  const { activityData, mapData, visitId } = props;
  const { selectedDate, VisitsRes } = activityData;

  return (
    <div className="beat-plans-calender-activity-view">
      <div className="beat-plans-calender-activity-header">
        <div className="beat-plans-calender-date-activity">
          <GetString
            text={`${moment(selectedDate).format('DD MMM YYYY')}`}
            fontColor="#414854"
            fontStyle="semibold"
            fontSize="14px"
          />
        </div>
      </div>
      <List
        className="beat-plans-calender-timeline-wrapper"
        sx={{
          position: 'relative',
          overflow: 'scroll',
          padding: '0px',
          '& ul': { padding: 0 },
        }}
      >
        {!_.isEmpty(VisitsRes) ? (
          VisitsRes?.map((data) => (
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

                    <GetString
                      text={moment(data?.tripData?.date).format('DD MMM YYYY')}
                      fontColor="#808285"
                      fontStyle="semibold"
                      style={{
                        whiteSpace: 'nowrap',
                        padding: '4px 12px',
                        backgroundColor: '#FFFFFF',
                        borderRadius: '24px',
                      }}
                    />

                    <div
                      style={{ width: '100%', border: '1px solid #DFE0E0' }}
                    />
                  </div>
                </ListSubheader>
                <div className="beat-plans-calender-timeline">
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
