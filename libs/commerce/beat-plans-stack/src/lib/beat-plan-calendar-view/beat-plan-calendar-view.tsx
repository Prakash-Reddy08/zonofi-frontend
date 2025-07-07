// BeatPlanCalendarView.tsx
import React from 'react';
import { GetString, ZoSelect } from '@zonofi/zo-components';
import { useBeatPlanCalendar } from './hooks/use-beat-plan-calendar';
import { ArrowBackIos, ArrowForwardIos } from '@mui/icons-material';
import { Popover, Divider, List, ListItem } from '@mui/material';

import { BeatPlanHeaderTools } from '../beat-plan-header-tools/beat-plan-header-tools';

import './beat-plan-calendar-view.scss';
import {
  BeatPlanTypeEnum,
  GetBeatPlanByRouteResponse,
  GetBeatPlanByTeamMemberResponse,
  TeamMember,
  CustomerGroupListItem,
  BeatPlanViewType,
} from '@zonofi/seller-rtk-store';
import { AvatarNew, SHARED_SVGS, globalStyles } from '@zonofi/shared';
import moment from 'moment';

export interface ListItemOptions {
  id: string;
  value: string;
  label: string;
}

interface BeatPlanCalendarViewProps {
  eventsByRoute: GetBeatPlanByRouteResponse;
  eventsByMember: GetBeatPlanByTeamMemberResponse;
  teamMembersList: ListItemOptions[];
  routesList: ListItemOptions[];
  onFetchByRoute: (
    routeId: string,
    startDate?: string,
    endDate?: string
  ) => void;
  onFetchByMember: (
    teamMemberId: string,
    startDate?: string,
    endDate?: string
  ) => void;
  teamMemberData: TeamMember[];
  routesData: CustomerGroupListItem[];
  beatPlanViewType: BeatPlanViewType;
  setBeatPlanViewType: React.Dispatch<React.SetStateAction<BeatPlanViewType>>;
}

export const BeatPlanCalendarView: React.FC<BeatPlanCalendarViewProps> = ({
  eventsByRoute,
  eventsByMember,
  teamMembersList,
  routesList,
  onFetchByRoute,
  onFetchByMember,
  teamMemberData,
  routesData,
  beatPlanViewType,
  setBeatPlanViewType,
}) => {
  const {
    currentMonth,
    daysOfWeek,
    calendarCells,
    groupedEvents,
    prevMonth,
    nextMonth,
    sortBy,
    setSortBy,
    selectedData,
    setSelectedData,
    typeOptions,
    secondaryOptions,
    onSelectSecondary,
    anchorEl,
    setAnchorEl,
    hoveredEvents,
    setHoveredEvents,
    hoveredDate,
    setHoveredDate,
  } = useBeatPlanCalendar({
    eventsByRoute,
    eventsByMember,
    teamMembersList,
    routesList,
    onFetchByRoute,
    onFetchByMember,
  });

  const badgeBorderColor =
    sortBy === BeatPlanTypeEnum.Routes ? '#002E73' : '#734D00';
  const badgeBgColor =
    sortBy === BeatPlanTypeEnum.Routes ? '#EBF6FD' : '#FFF7E6';

  const selectedTeamMember = teamMemberData?.find(
    (x) => x?.id === selectedData?.id
  );
  const selectedRoute = routesData?.find((y) => y.id === selectedData?.id);

  return (
    <div className="beatplan-calendar">
      <div className="header">
        <BeatPlanHeaderTools
          beatPlanViewType={beatPlanViewType}
          setBeatPlanViewType={setBeatPlanViewType}
        />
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
              style={{ marginRight: -2 }}
            >
              <ArrowBackIos fontSize="small" sx={{ width: 16, height: 16 }} />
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
            <div className="filter-group">
              <ZoSelect
                options={typeOptions}
                value={sortBy}
                placeholder={'Select'}
                onSelectValue={(v) => {
                  //@ts-ignore
                  setSortBy(v);
                  if (v === BeatPlanTypeEnum.Routes) {
                    setSelectedData(routesList?.[0]);
                  } else {
                    setSelectedData(teamMembersList?.[0]);
                  }
                }}
                singleSelect
                fontSize={14}
                customMenuItemStyles={{ width: '146px' }}
                customInputStyle={{
                  border: 'none',
                  boxShadow: 'none',
                  borderRadius: '0px',
                  height: '36px',
                  //@ts-ignore
                  '& .MuiOutlinedInput-notchedOutline': {
                    border: 0,
                    height: '36px',
                  },
                  //@ts-ignore
                  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                    border: 'none',
                  },
                }}
              />
              <div
                style={{ width: 1, height: 36, backgroundColor: '#D9D9D9' }}
              />
              <ZoSelect
                options={secondaryOptions}
                value={selectedData?.value ?? ''}
                onSelectValue={(val) => {
                  const id =
                    sortBy === BeatPlanTypeEnum.Routes
                      ? routesList?.find((x) => x?.value === val)?.id
                      : teamMembersList?.find((x) => x?.value === val)?.id;
                  onSelectSecondary(id || '', val);
                }}
                fontSize={14}
                customInputStyle={{
                  border: 'none',
                  boxShadow: 'none',
                  height: '36px',
                  borderRadius: '0px',
                  //@ts-ignore
                  '& .MuiOutlinedInput-notchedOutline': {
                    border: 0,
                    height: '36px',
                  },
                  //@ts-ignore
                  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                    border: 'none',
                  },
                }}
                isSearch
                customMenuStyles={{ maxHeight: '400px' }}
                selectInputStyle={{ fontSize: '14px' }}
                placeholder={
                  sortBy === BeatPlanTypeEnum.Routes
                    ? 'Select Route'
                    : 'Select Member'
                }
                singleSelect
              />
            </div>
          </div>
        </div>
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

              {events.slice(0, 2).map((ev) => (
                <div
                  key={ev.id}
                  className="badge"
                  style={{
                    borderColor:
                      sortBy === BeatPlanTypeEnum.TeamMembers &&
                      ev.resource?.isCutomersIncludes
                        ? '#002E73'
                        : badgeBorderColor,
                    backgroundColor:
                      sortBy === BeatPlanTypeEnum.TeamMembers &&
                      ev.resource?.isCutomersIncludes
                        ? '#EBF6FD'
                        : badgeBgColor,
                  }}
                >
                  <GetString text={ev.title} fontSize="12px" />
                </div>
              ))}

              {events.length > 3 && (
                <div className="more">+{events.length - 2} more</div>
              )}
            </div>
          );
        })}
      </div>

      {/* Hover Popover */}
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
              ...globalStyles.flexRowAlCenter,
              ...globalStyles.mB16,
            }}
          >
            <img src={SHARED_SVGS.CalendarIcon} />
            <GetString
              text={moment(hoveredEvents?.[0]?.date).format(
                'dddd, DD MMM YYYY'
              )}
              fontColor="#595959"
              style={{ ...globalStyles.mL8 }}
            />
          </div>

          <GetString
            text={sortBy === BeatPlanTypeEnum.Routes ? 'Route' : 'Team Member'}
            fontColor="#262626"
            fontSize="14px"
            fontStyle="semibold"
            style={{ ...globalStyles.mB8 }}
          />

          {sortBy === BeatPlanTypeEnum.TeamMembers ? (
            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenter,
              }}
            >
              <AvatarNew
                cfa
                size={32}
                title={
                  hoveredEvents?.[0]?.resource?.member?.employeeName ?? 'N/A'
                }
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
                    hoveredEvents?.[0]?.resource?.member?.employeeName ??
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
                      hoveredEvents?.[0]?.resource?.member?.phone ??
                      '+91 XXXXX XXXXX'
                    }
                    fontColor="#8C8C8C"
                    fontSize="12px"
                  />
                  <GetString
                    text={`• ${hoveredEvents?.[0]?.resource?.member?.userType}`}
                    style={{ ...globalStyles.mL4 }}
                    fontSize="12px"
                    fontColor="#8C8C8C"
                  />
                </div>
              </div>
            </div>
          ) : (
            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenterJcSpaceBetn,
                width: '100%',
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
                    width: 32,
                    height: 32,
                    ...globalStyles.displayFlex,
                    ...globalStyles.flexRowAlCenterJcCenter,
                    backgroundColor: '#F0F0F0',
                    borderRadius: '18px',
                    ...globalStyles.mR8,
                  }}
                >
                  <div>{hoveredEvents?.[0]?.resource?.route?.emojiId}</div>
                </div>
                <GetString
                  text={selectedRoute?.name ?? 'N/A'}
                  fontColor="#262626"
                  fontSize="14px"
                />
              </div>
              <GetString
                text={`Customers: ${selectedRoute?.customerCount}`}
                fontColor="#595959"
                fontSize="12px"
              />
            </div>
          )}

          <Divider />

          {sortBy === BeatPlanTypeEnum.Routes ? (
            <GetString
              text={`Team Member(${hoveredEvents?.length})`}
              fontColor="#262626"
              fontStyle="semibold"
            />
          ) : (
            <GetString
              text={
                hoveredEvents?.[0]?.resource?.isCutomersIncludes
                  ? 'Customers for the day'
                  : 'Routes for the day'
              }
              fontColor="#262626"
              fontStyle="semibold"
            />
          )}

          <List className="popover-list">
            {hoveredEvents.map((ev) => {
              const { member, route } = ev.resource;
              const isCustomersIncludes =
                sortBy === BeatPlanTypeEnum.TeamMembers &&
                ev.resource?.isCutomersIncludes;
              return (
                <ListItem key={ev.id}>
                  {sortBy === BeatPlanTypeEnum.TeamMembers ? (
                    isCustomersIncludes ? (
                      <div
                        style={{
                          ...globalStyles.displayFlex,
                          ...globalStyles.flexRowAlCenter,
                        }}
                      >
                        <AvatarNew
                          cfa
                          size={32}
                          title={ev.resource?.customer?.name ?? 'N/A'}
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
                              ev.resource?.customer?.name ?? '<Not-Available>'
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
                              text={ev.resource?.customer?.companyName ?? ''}
                              fontColor="#8C8C8C"
                              fontSize="12px"
                            />
                            <GetString
                              text={`• ${
                                ev.resource?.customer?.phone ??
                                '+91 XXXXX XXXXX'
                              }`}
                              fontSize="12px"
                              style={{ ...globalStyles.mL4 }}
                              fontColor="#8C8C8C"
                            />
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div
                        style={{
                          ...globalStyles.displayFlex,
                          ...globalStyles.flexRowAlCenterJcSpaceBetn,
                          width: '100%',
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
                              width: 32,
                              height: 32,
                              ...globalStyles.displayFlex,
                              ...globalStyles.flexRowAlCenterJcCenter,
                              backgroundColor: '#F0F0F0',
                              borderRadius: '18px',
                              ...globalStyles.mR8,
                            }}
                          >
                            <div>{route?.emojiId}</div>
                          </div>
                          <GetString
                            text={route?.name ?? 'N/A'}
                            fontColor="#262626"
                            fontSize="14px"
                          />
                        </div>
                        <GetString
                          text={`Customers: ${route?.customerCount}`}
                          fontColor="#595959"
                          fontSize="12px"
                        />
                      </div>
                    )
                  ) : (
                    <div
                      style={{
                        ...globalStyles.displayFlex,
                        ...globalStyles.flexRowAlCenter,
                      }}
                    >
                      <AvatarNew
                        cfa
                        size={32}
                        title={member.employeeName ?? 'N/A'}
                      />
                      <div
                        style={{
                          ...globalStyles.displayFlex,
                          ...globalStyles.flexColumn,
                          ...globalStyles.mL8,
                        }}
                      >
                        <GetString
                          text={member.employeeName ?? '<Not-Available>'}
                          fontSize="14px"
                        />
                        <div
                          style={{
                            ...globalStyles.displayFlex,
                            ...globalStyles.alignItemsCenter,
                          }}
                        >
                          <GetString
                            text={member?.phone ?? '+91 XXXXX XXXXX'}
                            fontColor="#8C8C8C"
                            fontSize="12px"
                          />
                          <GetString
                            text={`• ${member?.userType}`}
                            fontColor="#8C8C8C"
                            fontSize="12px"
                            style={{ ...globalStyles.mL4 }}
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </ListItem>
              );
            })}
          </List>
        </div>
      </Popover>
    </div>
  );
};
export default BeatPlanCalendarView;
