import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { Event } from './model';
import { eventsApi } from './api';
import _ from 'lodash';
import moment from 'moment';

const EVENTS_FEATURE_KEY = 'events';

interface eventsState {
  events: Event[];
}
export const initialEventsState: eventsState = {
  events: [],
};

export const eventsSlice = createSlice({
  name: EVENTS_FEATURE_KEY,
  initialState: initialEventsState,
  reducers: {
    addEvents(state, action: PayloadAction<Event[]>) {
      action.payload.forEach((x) => {
        state.events.push(x);
      });
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      eventsApi.endpoints.getEvents.matchFulfilled,
      (state, action) => {
        eventsSlice.caseReducers.addEvents(state, action);
      }
    );
  },
});

export const { addEvents } = eventsSlice.actions;

const getEventsState = (rootState: RootState): eventsState =>
  rootState[EVENTS_FEATURE_KEY];

export const getEvents = createSelector(getEventsState, (state) => {
  const descEvents = _.orderBy(state.events, ['date'], ['desc']);
  const events = descEvents.map((e) => {
    return {
      ...e,
      _date: moment(e.date).format('MM-DD-YYYY'),
    };
  });

  console.log(events, 'eventseventsevents');
  return _.groupBy(events, '_date');
});
