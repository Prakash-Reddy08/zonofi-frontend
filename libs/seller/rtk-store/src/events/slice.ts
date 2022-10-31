import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { Event } from './model';
import { eventsApi } from './api';
import _ from 'lodash';
import moment from 'moment';

const EVENTS_FEATURE_KEY = 'workspace';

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
    addEvents(state, action: PayloadAction<Event>) {
      state.events = [...state.events, action?.payload];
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
  return _.groupBy(events, '_date');
});
