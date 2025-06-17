import React, { useState, useMemo, useRef } from 'react';
import { Calendar, momentLocalizer, EventProps } from 'react-big-calendar';
import moment from 'moment';
import { GetString, ZoSelect } from '@zonofi/zo-components';
import './beat-plan-calendar-view.scss';
import {
  BeatPlanRoute,
  BeatPlanTeamMember,
  GetBeatPlanByRouteResponse,
  GetBeatPlanByTeamMemberResponse,
  BeatPlanType,
  BeatPlanTypeEnum,
} from '@zonofi/seller-rtk-store';

import {
  SimpleEvent,
  useBeatPlanCalendar,
} from './hooks/use-beat-plan-calendar';

const localizer = momentLocalizer(moment);

export interface ListItemOptions {
  id: string;
  value: string;
  label: string;
}

interface CalendarViewProps {
  beatPlanByRoutesData: GetBeatPlanByRouteResponse;
  beatPlanByTeamMembersData: GetBeatPlanByTeamMemberResponse;
  teamMembersList: ListItemOptions[];
  routesList: ListItemOptions[];
  fetchBeatPlanByRoute: (payload: { routeId: string }) => void;
  fetchBeatPlanByTeamMember: (payload: { teamMemberId: string }) => void;
}

export const BeatPlanCalendarView: React.FC<CalendarViewProps> = ({
  beatPlanByRoutesData,
  beatPlanByTeamMembersData,
  teamMembersList,
  routesList,
}) => {
  const {
    handleHide,
    handleEventMouseOver,
    hoverInfo,
    setSortBy,
    sortBy,
    events,
    displayOptions,
    typeOptions,
    handleSecondChange,
    selectedTeamberValue,
    selectedRouteValue,
  } = useBeatPlanCalendar({
    beatPlanByRoutesData,
    beatPlanByTeamMembersData,
    teamMembersList,
    routesList,
  });

  const EventComponent: React.FC<EventProps<SimpleEvent>> = ({ event }) => (
    <div
      className="rbc-event"
      onMouseEnter={(e) => handleEventMouseOver(event, e)}
      onMouseLeave={handleHide}
    >
      <GetString text={event.title} fontStyle="semibold" />
    </div>
  );

  return (
    <div className="calendar-container">
      <div className="calendar-header">
        <div className="sort-group">
          <GetString text="Sort by:" fontColor="#8C8C8C" fontSize="14px" />

          <div className="beatplan-filter-container">
            <div className="filter-item">
              <ZoSelect
                options={typeOptions}
                value={sortBy}
                onSelectValue={(val) => setSortBy(val)}
                placeholder="Sort by"
                singleSelect
              />
            </div>

            <div className="filter-item">
              <ZoSelect
                options={displayOptions}
                value={
                  sortBy === BeatPlanTypeEnum.Routes
                    ? selectedRouteValue
                    : selectedTeamberValue
                }
                onSelectValue={handleSecondChange}
                placeholder={
                  sortBy === BeatPlanTypeEnum.Routes
                    ? 'Select Route'
                    : 'Select Team Member'
                }
                singleSelect
                disabled={false}
              />
            </div>
          </div>
        </div>
      </div>

      <Calendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        style={{ height: 600 }}
        components={{ event: EventComponent }}
        tooltipAccessor={() => null}
      />

      {hoverInfo && (
        <div
          className="event-tooltip"
          style={{
            top: hoverInfo.anchor.offsetTop + 24,
            left: hoverInfo.anchor.offsetLeft,
          }}
        >
          {/* render hover details based on sortBy */}
          {sortBy === 'Routes' ? (
            <>
              <GetString
                text="Team Member(s) for this route:"
                fontStyle="semibold"
              />
              {hoverInfo.event.resource.dateSchedule.teamMembers.map(
                (m: BeatPlanTeamMember) => (
                  <div key={m.id} className="tooltip-item">
                    <GetString text={m.employeeName} />
                  </div>
                )
              )}
            </>
          ) : (
            <>
              <GetString text="Routes for this member:" fontStyle="semibold" />
              {hoverInfo.event.resource.entry.routes.map((r: BeatPlanRoute) => (
                <div key={r.id} className="tooltip-item">
                  <GetString text={r.name} />
                </div>
              ))}
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default BeatPlanCalendarView;
