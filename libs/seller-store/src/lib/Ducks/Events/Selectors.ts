import moment from 'moment';

import { eventsAdapter } from './EventsSlice';
import { store } from '../../root/ReduxStore';
import _orderBy from 'lodash/orderBy';

export const eventsSelectors = eventsAdapter.getSelectors(
  //@ts-ignore
  (state) => state.events
);

export const eventsNativeSelectors = eventsAdapter.getSelectors();

const getEventsStore = () => store.getState().eventsData.events;

export const getAllEvents = (events = getEventsStore()) =>
  eventsNativeSelectors.selectAll(events);

export const getAllEventIds = (events = getEventsStore()) =>
  eventsNativeSelectors.selectIds(events);

export const getEventById = (id, events = getEventsStore()) =>
  eventsNativeSelectors.selectById(events, id);

export const getEventsCount = (events = getEventsStore()) =>
  eventsNativeSelectors.selectTotal(events);

const groupBy = (array, key) => {
  return array.reduce((result, currentValue) => {
    (result[currentValue[key]] = result[currentValue[key]] || []).push(
      currentValue
    );
    return result;
  }, {});
};

export const getAllEventsInWorkspace = ({
  events = getEventsStore(),
  workspaceId
}) => {
  // Todo : YKS
  // - Add custom selector
  const allEvents = getAllEvents(events);
  const descEvents = _orderBy(allEvents, ['date'], ['desc']);
  console.log('descEvents', descEvents);

  const updatedEvents = descEvents.map((e) => {
    const date = moment(e.date);
    const id = `${date.format('MM')}-${date.format('DD')}-${date.format(
      'YYYY'
    )}`;
    return {
      ...e,
      _date: id
    };
  });
  const groupedEvents = groupBy(updatedEvents, '_date');
  return groupedEvents;
};

export const isLoading = (events = getEventsStore()) => events.isLoading;

export const getMonthCount = (events = getEventsStore()) => {
  return events.monthCount;
};
