// BeatPlanCalendarView.tsx
import React from 'react';
import { GetString, ZoSelect } from '@zonofi/zo-components';
import {
  SelectedResource,
  useBeatPlanCalendar,
} from './hooks/use-beat-plan-calendar';
import { ArrowBackIos, ArrowForwardIos } from '@mui/icons-material';
import { Popover, Divider, List, ListItem, ListSubheader } from '@mui/material';

import { BeatPlanHeaderTools } from '../beat-plan-header-tools/beat-plan-header-tools';

import './beat-plan-calendar-view.scss';
import {
  BeatPlanViewType,
  FolderItem,
  BeatPlanCalenderItem,
} from '@zonofi/seller-rtk-store';
import {
  AvatarNew,
  ChartSkeleton,
  CustomSvg,
  SHARED_SVGS,
  Tooltip,
  globalStyles,
} from '@zonofi/shared';
import TimeLine from './timeline';
import moment from 'moment';
import _ from 'lodash';
import { MultiRouteSelect } from '../multi-root-select/multi-route-select';
import ActivityView from './activity-view';
import { useGoogleMap } from './hooks/useGoogleMap';

export interface ListItemOptions {
  id: string;
  value: string;
  label: string;
}

interface BeatPlanCalendarViewProps {
  eventsByRoute: {
    date: string;
    teamMemberData: {
      teamMemberName: string;
      teamMemberPhone: string;
    }[];
  }[];
  routesList: ListItemOptions[];
  onFetchByRoute: (
    routeIds: string[] | null,
    folderIds: string | null,
    startDate?: string,
    endDate?: string,
  ) => void;
  routesData: FolderItem[];
  beatPlanViewType: BeatPlanViewType;
  setBeatPlanViewType: React.Dispatch<React.SetStateAction<BeatPlanViewType>>;
  FieldsOpsHeader: React.FC<{}>;
  isDataLoading: boolean;
}

export const BeatPlanCalendarView: React.FC<BeatPlanCalendarViewProps> = ({
  eventsByRoute,
  routesList,
  onFetchByRoute,
  routesData,
  beatPlanViewType,
  setBeatPlanViewType,
  FieldsOpsHeader,
  isDataLoading,
}) => {
  const {
    currentMonth,
    daysOfWeek,
    calendarCells,
    groupedEvents,
    prevMonth,
    nextMonth,
    sortBy,
    anchorEl,
    setAnchorEl,
    hoveredEvents,
    setHoveredEvents,
    hoveredDate,
    setHoveredDate,
    getVisitData,
    VisitsRes,
    modifyLocation,
    setModifyLocation,
    userClockInData,
    selectedDate,
    updatedLatLng,
    setUpdatedLatLng,
    setUpdateCustomer,
    updateLoaction,
    selectedId,
    setSelectedId,
    selectedRouteIds,
    setSelectedRouteIds,
    selectedFolderId,
    setSelectedFolderId,
    isOpenActivities,
    setIsOpenActivities,
    getUserActivity,
    updateCustomer,
    selectedTeamMembers,
    selectedRoute,
    selectedMember,
    setSelectedMember,
    selectedDateResource,
  } = useBeatPlanCalendar({
    eventsByRoute,
    routesList,
    onFetchByRoute,
  });

  const activityData = {
    modifyLocation,
    setModifyLocation,
    userClockInData,
    selectedDate,
    updatedLatLng,
    setUpdatedLatLng,
    setUpdateCustomer,
    updateCustomer,
    updateLoaction,
    VisitsRes,
    setSelectedId,
  };
  const mapData = useGoogleMap();

  const badgeBorderColor = '#002E73';
  const badgeBgColor = '#EBF6FD';

  return (
    <div style={{ ...globalStyles.displayFlex, flex: 1, overflow: 'hidden' }}>
      <div
        style={{
          ...globalStyles.displayFlex,
          ...globalStyles.flexColumn,
          width: '100%',
        }}
      >
        <FieldsOpsHeader />
        <div className="beat-plan-screen">
          <div className="beatplan-calendar">
            <div className="header">
              <div
                style={{
                  ...globalStyles.displayFlex,
                  ...globalStyles.flexRowAlCenter,
                  gap: 12,
                }}
              >
                <div className="nav">
                  <button
                    className="nav-arrow"
                    onClick={prevMonth}
                    style={{ marginRight: -4 }}
                  >
                    <ArrowBackIos
                      fontSize="small"
                      sx={{ width: 16, height: 16 }}
                    />
                  </button>

                  <span className="month-year primary-font-regular">
                    {currentMonth.format('MMMM YYYY')}
                  </span>

                  <button className="nav-arrow" onClick={nextMonth}>
                    <ArrowForwardIos
                      fontSize="small"
                      sx={{ width: 16, height: 16 }}
                    />
                  </button>
                </div>
                <div className="filters">
                  <span className="filter-label">Filter by:</span>
                  <MultiRouteSelect
                    options={routesData}
                    selectedRouteIds={selectedRouteIds}
                    setSelectedRouteIds={setSelectedRouteIds}
                    selectedFolderId={selectedFolderId}
                    setSelectedFolderId={setSelectedFolderId}
                  />
                </div>
              </div>
              <BeatPlanHeaderTools
                beatPlanViewType={beatPlanViewType}
                setBeatPlanViewType={setBeatPlanViewType}
                showCreateBeatPlans={false}
              />
            </div>

            <div className="grid">
              {daysOfWeek.map((d) => (
                <div key={d} className="day-name">
                  <GetString text={d} />
                </div>
              ))}

              {calendarCells.map((day, idx) => {
                const dateKey = day
                  ? currentMonth.clone().date(day).format('YYYY-MM-DD')
                  : '';
                const events = dateKey ? groupedEvents[dateKey] || [] : [];
                const hasEvents = events.length > 0;

                return (
                  <div
                    key={idx}
                    className="cell"
                    onClick={(e) => {
                      if (hasEvents) {
                        setAnchorEl(e.currentTarget as HTMLElement);
                        setHoveredEvents(events);
                        setHoveredDate(dateKey);
                      }
                    }}
                    style={{ ...(hasEvents ? { cursor: 'pointer' } : {}) }}
                    // onMouseLeave={() => {
                    //   if (anchorEl) setAnchorEl(null);
                    // }}
                  >
                    {day && <div className="label">{day}</div>}

                    {isDataLoading ? (
                      <div
                        style={{
                          ...globalStyles.displayFlex,
                          width: '100px',
                          height: '42px',
                        }}
                      >
                        <ChartSkeleton />
                      </div>
                    ) : null}

                    {events.slice(0, 2).map((ev) => (
                      <div
                        key={ev.id}
                        className="badge"
                        style={{
                          borderColor: badgeBorderColor,
                          backgroundColor: badgeBgColor,
                        }}
                      >
                        <GetString text={ev.title} fontSize="12px" />
                      </div>
                    ))}

                    {events.length > 2 && (
                      <div className="more">+{events.length - 2} more</div>
                    )}
                  </div>
                );
              })}
            </div>

            <Popover
              open={Boolean(anchorEl)}
              anchorEl={anchorEl}
              onClose={() => setAnchorEl(null)}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'left',
              }}
              transformOrigin={{
                vertical: 'top',
                horizontal: 'left',
              }}
              sx={{
                maxHeight: '380px',
                overflow: 'unset',
              }}
              classes={{ paper: 'cell-popover' }}
              disableRestoreFocus
              PaperProps={{
                onMouseEnter: () => {},
                style: { pointerEvents: 'auto' },
              }}
            >
              <div className="popover-content">
                <div
                  style={{
                    ...globalStyles.displayFlex,
                    ...globalStyles.flexRowAlCenterJcSpaceBetn,
                    ...globalStyles.mB4,
                  }}
                >
                  <div
                    style={{
                      ...globalStyles.displayFlex,
                      ...globalStyles.flexRowAlCenter,
                    }}
                  >
                    <div
                      style={{
                        backgroundColor: '#FFD1DC',
                        padding: 10,
                        borderRadius: 24,
                        minWidth: 16,
                        ...globalStyles.displayFlex,
                        ...globalStyles.flexRowAlCenterJcCenter,
                        ...globalStyles.mR12,
                        ...globalStyles.mT4,
                      }}
                    >
                      <img src={SHARED_SVGS.CalendarIcon} alt="" />
                    </div>
                    <div
                      style={{
                        ...globalStyles.displayFlex,
                        ...globalStyles.flexColumn,
                      }}
                    >
                      <GetString
                        text={moment(hoveredEvents?.[0]?.date).format(
                          'dddd, DD MMM YYYY',
                        )}
                        fontColor="#595959"
                      />
                      {/* <Tooltip
                        title={`Routes: ${hoveredEvents?.[0]?.resource?.route
                          ?.slice(0, 3)
                          ?.map((x) => x?.name)
                          ?.join(',')} ${
                          hoveredEvents?.[0]?.resource?.route?.length > 3
                            ? `+ ${
                                hoveredEvents?.[0]?.resource?.route?.length - 3
                              }`
                            : ''
                        }`}
                      >
                        <GetString
                          text={`${hoveredEvents?.[0]?.resource?.route
                            ?.map((x) => x?.name)
                            ?.join(',')}`}
                          fontColor="#595959"
                          fontSize="12px"
                        />
                      </Tooltip> */}
                    </div>
                  </div>
                  <img
                    src={SHARED_SVGS.ArrowPointer}
                    alt=""
                    style={{ cursor: 'pointer' }}
                    onClick={() => {
                      getUserActivity(
                        selectedDateResource?.[0]?.member?.teamMemberId ?? '',
                      );
                      setIsOpenActivities(true);
                      setAnchorEl(null);
                    }}
                  />
                </div>

                <Divider />
                <GetString
                  text={`Team Member(${hoveredEvents?.length})`}
                  fontColor="#262626"
                  fontStyle="semibold"
                  style={{ ...globalStyles.mB4 }}
                />
                <div
                  style={{
                    ...globalStyles.displayFlex,
                    ...globalStyles.flexColumn,
                    overflow: 'scroll',
                    height: 300,
                  }}
                >
                  {selectedDateResource?.map((ev) => {
                    const { member, route } = ev;
                    return (
                      <>
                        <div
                          style={{
                            ...globalStyles.displayFlex,
                            ...globalStyles.flexColumn,
                          }}
                        >
                          <div
                            style={{
                              ...globalStyles.displayFlex,
                              ...globalStyles.flexRowAlCenterJcSpaceBetn,
                              width: '100%',
                              gap: 10,
                            }}
                          >
                            <div
                              style={{
                                ...globalStyles.displayFlex,
                                ...globalStyles.flexColumn,
                              }}
                            >
                              <GetString
                                text={member?.teamMemberName ?? 'N/A'}
                                fontColor="#262626"
                                fontSize="14px"
                              />

                              <GetString
                                text={`Routes: ${route
                                  ?.slice(0, 3)
                                  ?.map((x) => x?.name)
                                  ?.join(', ')} ${
                                  route?.length > 3
                                    ? `+ ${route?.length - 3}`
                                    : ''
                                }`}
                                fontColor="#595959"
                                fontSize="12px"
                                style={{ lineBreak: 'anywhere' }}
                              />
                            </div>

                            <GetString
                              text={`Customers: ${member?.customers?.length}`}
                              fontColor="#595959"
                              fontSize="12px"
                              style={{ width: 'max-content' }}
                            />
                          </div>
                          {member?.customers?.length > 0 && (
                            <List className="popover-list">
                              {member?.customers?.map((customer, index) => (
                                <ListItem key={index}>
                                  <div
                                    style={{
                                      ...globalStyles.displayFlex,
                                      ...globalStyles.flexRowAlCenter,
                                    }}
                                  >
                                    <AvatarNew
                                      cfa
                                      size={32}
                                      title={customer.customerName ?? 'N/A'}
                                    />
                                    <div
                                      style={{
                                        ...globalStyles.displayFlex,
                                        ...globalStyles.flexColumn,
                                        ...globalStyles.mL8,
                                      }}
                                    >
                                      <GetString
                                        text={
                                          customer?.customerName ??
                                          '<Not-Available>'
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
                                            customer?.customerPhone ??
                                            '+91 XXXXX XXXXX'
                                          }
                                          fontColor="#8C8C8C"
                                          fontSize="12px"
                                        />
                                        <GetString
                                          text={`• ${customer?.customerCompanyName}`}
                                          fontColor="#8C8C8C"
                                          fontSize="12px"
                                          style={{ ...globalStyles.mL4 }}
                                        />
                                      </div>
                                    </div>
                                  </div>
                                </ListItem>
                              ))}
                            </List>
                          )}
                        </div>
                        <Divider />
                      </>
                    );
                  })}
                </div>
              </div>
            </Popover>
          </div>
        </div>
      </div>

      {isOpenActivities && (
        <ActivityView
          activityData={activityData}
          mapData={mapData}
          getUserActivity={getUserActivity}
          selectedTeamMembers={selectedTeamMembers}
          closeActivities={() => {
            setIsOpenActivities(false);
          }}
          selectedMember={selectedMember}
          setSelectedMember={setSelectedMember}
          routes={selectedRoute}
        />
      )}
    </div>
  );
};
export default BeatPlanCalendarView;
