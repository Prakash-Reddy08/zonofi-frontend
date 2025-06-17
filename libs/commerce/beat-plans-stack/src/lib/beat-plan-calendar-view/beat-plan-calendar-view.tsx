// BeatPlanCalendarView.tsx
import React from 'react';
import { GetString, ZoSelect } from '@zonofi/zo-components';
import { useBeatPlanCalendar } from './hooks/use-beat-plan-calendar';
import { ChevronLeft, ChevronRight } from '@mui/icons-material';
import {
  Popover,
  Typography,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';

import './beat-plan-calendar-view.scss';
import {
  BeatPlanTypeEnum,
  GetBeatPlanByRouteResponse,
  GetBeatPlanByTeamMemberResponse,
} from '@zonofi/seller-rtk-store';
import { Avatar } from '@zonofi/shared';

export interface ListItemOptions {
  id: string;
  value: string;
  label: string;
}

interface Props {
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
}

export const BeatPlanCalendarView: React.FC<Props> = ({
  eventsByRoute,
  eventsByMember,
  teamMembersList,
  routesList,
  onFetchByRoute,
  onFetchByMember,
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

  const badgeColor =
    sortBy === BeatPlanTypeEnum.Routes ? '#164B68' : '#734D00)';

  return (
    <div className="beatplan-calendar">
      <div className="header">
        <div className="nav">
          <button className="nav-arrow" onClick={prevMonth}>
            <ChevronLeft fontSize="small" />
          </button>

          <span className="month-year primary-font-regular">
            {currentMonth.format('MMMM YYYY')}
          </span>

          <button className="nav-arrow" onClick={nextMonth}>
            <ChevronRight fontSize="small" />
          </button>
        </div>
        <div className="filters">
          <span className="filter-label">Sort by:</span>
          <div className="filter-group">
            <ZoSelect
              options={typeOptions}
              value={sortBy}
              placeholder={'Select'}
              onSelectValue={(v) => setSortBy(v as BeatPlanTypeEnum)}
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
            <div style={{ width: 1, height: 36, backgroundColor: '#D9D9D9' }} />
            <ZoSelect
              options={secondaryOptions}
              value={selectedData.value}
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

      <div className="grid">
        {daysOfWeek.map((d) => (
          <div key={d} className="day-name">
            <GetString text={d} />
          </div>
        ))}

        {/* {calendarCells.map((day, idx) => {
          const dateKey = day
            ? currentMonth.clone().date(day).format('YYYY-MM-DD')
            : '';
          const events = dateKey ? groupedEvents[dateKey] || [] : [];

          return (
            <div key={idx} className="cell">
              {day && <div className="label">{day}</div>}
              {events.slice(0, 3).map((ev) => (
                <div
                  key={ev.id}
                  className="badge"
                  style={{ borderColor: badgeColor }}
                  onMouseEnter={e => {
                    if (events.length) {
                      setAnchorEl(e.currentTarget);
                      setHoveredEvents(events);
                      setHoveredDate(dateKey);
                    }
                  }}
                  onMouseLeave={() => setAnchorEl(null)}
                >
                  <GetString text={ev.title} fontSize="12px" />
                </div>
              ))}
              {events.length > 3 && (
                <div className="more" style={{ color: badgeColor }}>
                  +{events.length - 3} more
                </div>
              )}
            </div>
          );
        })} */}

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
              onMouseEnter={
                hasEvents
                  ? (e) => {
                      setAnchorEl(e.currentTarget as HTMLElement);
                      setHoveredEvents(events);
                      setHoveredDate(dateKey);
                    }
                  : undefined
              }
              onMouseLeave={() => {
                if (anchorEl) setAnchorEl(null);
              }}
            >
              {day && <div className="label">{day}</div>}

              {events.slice(0, 3).map((ev) => (
                <div
                  key={ev.id}
                  className="badge"
                  style={{ borderColor: badgeColor }}
                >
                  <GetString text={ev.title} fontSize="12px" />
                </div>
              ))}

              {events.length > 3 && (
                <div className="more" style={{ color: badgeColor }}>
                  +{events.length - 3} more
                </div>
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
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        transformOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        classes={{ paper: 'cell-popover' }}
        disableRestoreFocus
      >
        <div className="popover-content">
          <Typography variant="caption">
            {currentMonth.clone().format('dddd, DD MMM YYYY')}
          </Typography>
          <Typography variant="subtitle2" className="popover-header">
            {sortBy === BeatPlanTypeEnum.Routes ? 'Route' : 'Team Member'}
            {sortBy === BeatPlanTypeEnum.TeamMembers &&
              ` (${hoveredEvents.length})`}
          </Typography>
          <Divider />

          <List className="popover-list">
            {hoveredEvents.map((ev) => {
              const { member, route } = ev.resource;
              const primary =
                sortBy === BeatPlanTypeEnum.Routes
                  ? member.employeeName
                  : route.name;
              const count =
                sortBy === BeatPlanTypeEnum.Routes
                  ? member.customerCount
                  : route.customerCount;

              return (
                <ListItem key={ev.id}>
                  <ListItemIcon>
                    {sortBy === BeatPlanTypeEnum.Routes ? (
                      <img src={route?.icon} alt="" className="route-icon" />
                    ) : (
                      <Avatar cfa size={32} title={member.employeeName} />
                    )}
                  </ListItemIcon>

                  <ListItemText
                    primary={<GetString text={primary} />}
                    secondary={`Customers: ${count}`}
                    className="primary-font-regular"
                  />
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
