import {
  CustomSvg,
  SHARED_PNGS,
  SHARED_SVGS,
  globalStyles,
} from '@zonofi/shared';
import React, { useEffect, useMemo, useState } from 'react';
import moment from 'moment';
import TimeLine from './timeline';
import { isEmpty } from 'lodash';
import { GetString, ZoSelect } from '@zonofi/zo-components';
import { UseActivityTabState, UseGoogleMapState } from './modal';
import { List, ListSubheader } from '@mui/material';
import './activity-view.scss';
import _ from 'lodash';
import { titleTruncate } from '@zonofi/common';

interface ActivityViewProps {
  activityData: UseActivityTabState;
  mapData: UseGoogleMapState;
  visitId?: string;
  getUserActivity: (teamMemberId?: string | undefined) => void;
  selectedTeamMembers: {
    value: string;
    label: string;
  }[];
  closeActivities: () => void;
  routes: string;
}
export const ActivityView = (props: ActivityViewProps) => {
  const {
    activityData,
    mapData,
    visitId,
    getUserActivity,
    selectedTeamMembers,
    closeActivities,
    routes,
  } = props;
  const { selectedDate, VisitsRes } = activityData;
  const [selectedMember, setSelectedMember] = useState('');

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

  const tmOptions =
    selectedTeamMembers?.map((x) => ({
      label: x?.label,
      value: x?.label,
    })) ?? [];

  useEffect(() => {
    setSelectedMember('');
  }, [selectedTeamMembers]);

  return (
    <div className="beat-plans-calender-activity-view">
      <div className="beat-plans-calender-activity-header">
        <div className="beat-plans-calender-date-activity">
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenterJcSpaceBetn,
              margin: '12px 16px',
              width: '100%',
            }}
          >
            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenter,
              }}
            >
              <img
                src={SHARED_SVGS.CalendarIcon}
                style={{ height: 20, ...globalStyles.mR8 }}
              />
              <div
                style={{
                  ...globalStyles.displayFlex,
                  ...globalStyles.flexColumn,
                }}
              >
                <GetString
                  text={`${moment(selectedDate).format('DD MMM YYYY')}`}
                  fontColor="#414854"
                  fontStyle="semibold"
                  fontSize="16px"
                />

                <GetString text={routes} fontColor="#595959" fontSize="12px" />
              </div>
            </div>
            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenter,
                gap: '8px',
              }}
            >
              <CustomSvg
                svg={SHARED_SVGS.GroupTabIconComponent}
                colors={{
                  fill: '#000',
                }}
                height={20}
                width={20}
              />
              <img
                src={SHARED_SVGS.CrossIcon}
                alt=""
                style={{ cursor: 'pointer', height: 20 }}
                onClick={() => {
                  closeActivities();
                }}
              />
            </div>
          </div>
        </div>
      </div>
      <div
        style={{
          padding: '8px 12px',
          backgroundColor: '#fff',
          borderBottom: '1px solid #D9D9D9',
        }}
      >
        <ZoSelect
          options={[
            // { label: 'All Team Members', value: 'All Team Members' },
            ...tmOptions,
          ]}
          value={
            !_.isEmpty(selectedMember)
              ? selectedMember
              : selectedTeamMembers?.[0]?.label
          }
          onSelectValue={(val) => {
            const id = selectedTeamMembers?.find(
              (x) => x?.label === val
            )?.value;
            setSelectedMember(val);
            if (val === 'All Team Members') {
              getUserActivity();
            } else {
              getUserActivity(id);
            }
          }}
          fontSize={14}
          startAdornment={
            <img src={SHARED_SVGS.MemberIcon} alt="" style={{ height: 20 }} />
          }
          isSearch
          customMenuStyles={{ maxHeight: '400px' }}
          selectInputStyle={{ fontSize: '14px' }}
          placeholder={'select'}
          singleSelect
        />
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
                          : moment(data.tripData?.clockintime).format('hh:mm A')
                      }
                      clockOutTime={
                        isEmpty(data.tripData.clockouttime)
                          ? '-'
                          : moment(data.tripData?.clockouttime).format(
                              'hh:mm A'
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
            <img alt="" src={SHARED_PNGS.NoVisits} />
            <GetString
              text="No Data"
              fontColor="#262626"
              fontSize="14px"
              fontStyle="semibold"
            />
            <GetString
              text="there’s no data to display pls try with diffrent team member or date."
              fontColor="#262626"
              fontSize="14px"
              style={{
                width: '100%',
                ...globalStyles.mT8,
                textAlign: 'center',
              }}
            />
          </div>
        )}
      </List>
    </div>
  );
};

export default React.memo(ActivityView);
