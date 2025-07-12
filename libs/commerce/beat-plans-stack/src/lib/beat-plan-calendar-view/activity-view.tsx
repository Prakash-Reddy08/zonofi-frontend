import { SHARED_SVGS, globalStyles } from '@zonofi/shared';
import React, { useMemo } from 'react';
import moment from 'moment';
import TimeLine from './timeline';
import { isEmpty } from 'lodash';
import { GetString } from '@zonofi/zo-components';
import { UseActivityTabState, UseGoogleMapState } from './modal';
import { List, ListSubheader } from '@mui/material';
import './activity-view.scss';
import _ from 'lodash';
import { titleTruncate } from '@zonofi/common';

interface ActivityViewProps {
  activityData: UseActivityTabState;
  mapData: UseGoogleMapState;
  visitId?: string;
}
export const ActivityView = (props: ActivityViewProps) => {
  const { activityData, mapData, visitId } = props;
  const { selectedDate, VisitsRes } = activityData;

  const teamColors = useMemo(() => {
    const data = VisitsRes || [];
    const uniqueNames = Array.from(
      new Set(
        VisitsRes.map(
          (item) =>
            item?.visits?.[0]?.teamMemberDetails?.employeeName || '<Unknown>'
        )
      )
    );

    const COLORS = [
      '#B784FF', // purple
      '#008069', // teal
      '#FFD93D', // yellow
      '#FF6B6B', // red
      '#4ECDC4', // mint
      '#FFA500', // orange
      '#6A5ACD', // slate
    ];
    return uniqueNames.reduce<Record<string, string>>((map, name, idx) => {
      map[name] = COLORS[idx % COLORS.length];
      return map;
    }, {});
  }, [VisitsRes]);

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
          VisitsRes?.map((data) => {
            const tmName =
              data?.visits?.[0]?.teamMemberDetails?.employeeName ||
              '<Not-Available>';
            const tmColor = teamColors[tmName] || '#000';
            return (
              <li className="beat-plans-calender-timeline-container">
                <div className="beat-plans-calender-timeline-header">
                  <div
                    style={{
                      ...globalStyles.displayFlex,
                      ...globalStyles.flexRowAlCenter,
                      cursor: 'pointer',
                    }}
                  >
                    <div style={{ color: tmColor }}>
                      <SHARED_SVGS.AvatarNew />
                    </div>

                    <div
                      style={{
                        ...globalStyles.displayFlex,
                        ...globalStyles.flexColumn,
                        ...globalStyles.mL8,
                      }}
                    >
                      <GetString
                        text={
                          data?.visits?.[0]?.teamMemberDetails?.employeeName &&
                          !_.isEmpty(
                            data?.visits?.[0]?.teamMemberDetails?.employeeName
                          )
                            ? titleTruncate(
                                data?.visits?.[0]?.teamMemberDetails
                                  ?.employeeName,
                                35
                              )
                            : '<Not-Available>'
                        }
                        fontSize="14px"
                      />

                      <div
                        style={{
                          ...globalStyles.displayFlex,
                          ...globalStyles.alignItemsCenter,
                        }}
                      >
                        <GetString
                          text={
                            data?.visits?.[0]?.teamMemberDetails?.userType ??
                            '<Not-Available>'
                          }
                          fontColor="#8C8C8C"
                          fontSize="12px"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <ul>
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
            );
          })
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
