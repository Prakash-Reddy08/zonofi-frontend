import moment from 'moment';
import {
  createEntityAdapter,
  createSlice,
  PayloadAction,
} from '@reduxjs/toolkit';
import { EventPayload } from './Types';

import { AlertMessage } from '@zonofi/seller-components';
import { getEventsFromServer, getEventsSummaryFromServer } from './EventsThunk';

interface State {
  isLoading: boolean;
  monthCount: object;
}

const initialState: State = {
  isLoading: false,
  monthCount: [],
};

export const eventsAdapter = createEntityAdapter<EventPayload>({
  selectId: (event) => event.id,
});

const eventsSlice = createSlice({
  name: 'events',
  initialState: eventsAdapter.getInitialState(initialState),
  reducers: {
    addEvent(state, action: PayloadAction<any>) {
      console.log('addEvent', action.payload);
      eventsAdapter.addOne(state, action.payload);
      return state;
    },
    // : eventsAdapter.addOne,
    getEventsSuccess(state, action: PayloadAction<any>) {
      eventsAdapter.upsertMany(state, action.payload.events);
      console.log('state in get event success', state);
      return state;
    },
    getEventsFailed(state, action: PayloadAction<string>) {
      console.log('in get event failure ', state, action);
    },
    updateMonthCount(state, action: PayloadAction<any>) {
      state.monthCount = action.payload;
      return state;
    },
    removeEvents(state) {
      eventsAdapter?.removeAll(state);
    },
  },
  extraReducers: {
    [getEventsFromServer.pending as unknown as string]: (state) => {
      state.isLoading = true;
    },
    [getEventsFromServer.fulfilled as unknown as string]: (state, action) => {
      state.isLoading = false;
      if (action?.payload) {
        eventsAdapter.upsertMany(state, action.payload);
      }
    },
    [getEventsFromServer.rejected as unknown as string]: (state) => {
      state.isLoading = false;
      AlertMessage('Network failure!', 'Events could not be fetched');
    },
    [getEventsSummaryFromServer.pending as unknown as string]: (state) => {},
    [getEventsSummaryFromServer.fulfilled as unknown as string]: (
      state,
      action
    ) => {
      if (action?.payload) {
        state.monthCount = action.payload;
      }
    },
    [getEventsSummaryFromServer.rejected as unknown as string]: (state) => {
      AlertMessage('Network failure!', 'Events could not be fetched');
    },
  },
});

export const {
  addEvent,
  // getcataloguesFromServer,
  getEventsSuccess,
  getEventsFailed,
  updateMonthCount,
  removeEvents,
} = eventsSlice.actions;

export default eventsSlice.reducer;
