import _identity from 'lodash/identity';
import _pickBy from 'lodash/pickBy';
import { createAsyncThunk } from '@reduxjs/toolkit';
import moment from 'moment';
import { Api } from '@zonofi/seller-helpers';
import { updateMonthCount } from './EventsSlice';
import { bugsnagService } from '@zonofi/seller-helpers';

export const getEventsFromServer = createAsyncThunk(
  'events/getEvents',
  async (payload) => {
    try {
      //@ts-ignore
      const { workspaceId, ...paramObject } = payload;
      const params = _pickBy(paramObject, _identity);

      const queryParams = Object.keys(params)
        .map(
          (key) =>
            `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
        )
        .join('&');

      const response = await Api.get(`events/${workspaceId}?${queryParams}`);
      // Append workspaceId with response data
      const updatedResponse =
        response.data?.map((res) => {
          res.workspaceId = workspaceId;
          return res;
        }) || [];
      return updatedResponse;
    } catch (err) {
      bugsnagService.notify({
        error: 'Error in getting events',
      });
    }
  }
);

export const getEventsSummaryFromServer = createAsyncThunk(
  'events/getEventsSummary',
  async (payload) => {
    try {
      //@ts-ignore
      const { workspaceId, ...paramObject } = payload;
      const params = _pickBy(paramObject, _identity);

      const queryParams = Object.keys(params)
        .map(
          (key) =>
            `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
        )
        .join('&');

      const response = await Api.get(
        `events/summary/${workspaceId}?${queryParams}`
      );
      // Append workspaceId with response data
      const updatedResponse =
        response.data?.map((res) => {
          res.workspaceId = workspaceId;
          return res;
        }) || [];
      return updatedResponse;
    } catch (err) {
      bugsnagService.notify({
        error: 'Error in getting events summary',
      });
    }
  }
);

export const createEvent = (payload) => async (dispatch) => {
  try {
  } catch (err) {
    console.log(err);
    // ToastAndroid.showWithGravityAndOffset(
    //   'Error getting workspaces.',
    //   ToastAndroid.LONG,
    //   ToastAndroid.BOTTOM,
    //   0,
    //   150,
    // );
  }
};

export const updateEventsSummary =
  ({ date }) =>
  async (dispatch, getState) => {
    const state = getState();
    let monthCount = state.eventsData?.events?.monthCount ?? [];

    if (!date) return;
    const key = moment(date).utc().format('YYYY-MM-DD');
    const dayIndex = monthCount.findIndex((m) => m.createdDate === key);
    if (dayIndex === -1) {
      const newDay = {
        createdDate: key,
        count: 1,
      };
      monthCount = [...monthCount, newDay];
    } else {
      const newDay = {
        ...monthCount[dayIndex],
        count: monthCount[dayIndex].count + 1,
      };
      const [...restDays] = monthCount;
      monthCount = [newDay, ...restDays];
    }
    dispatch(updateMonthCount(monthCount));
  };
