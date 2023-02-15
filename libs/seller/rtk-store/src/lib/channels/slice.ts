import {
  createEntityAdapter,
  createSlice,
  EntityState,
  PayloadAction,
} from '@reduxjs/toolkit';
import _ from 'lodash';
import { RootState, threadsSlice } from '../../lib';
import { channelsApi } from './api';
import { Channel } from './model';
import { channelParser } from './parser';

export const channelsAdapter = createEntityAdapter<Channel>({
  selectId: (channel) => channel?.id,
});
const initialState = channelsAdapter.getInitialState();

export const channelsSlice = createSlice({
  name: 'channels',
  initialState: initialState,
  reducers: {
    addChannel: channelsAdapter.addOne,
    addChannels: channelsAdapter.addMany,
    updateChannel: channelsAdapter.upsertOne,
    updateChannelsPropsById: channelsAdapter.upsertMany,
    updateChannels(state, action: PayloadAction<Channel[]>) {
      const channels: Channel[] = [];
      action?.payload.forEach((item) => {
        // console.log(item.id, 'ITEM-ID-CHANNEL');
        const oldChannel = state.entities[item.id];
        const channel = channelParser(item, oldChannel);
        channels.push(channel);
      });
      try {
        channelsAdapter.upsertMany(state, channels);
      } catch (ex) {
        console.log(ex, 'exxxxxx');
      }
    },
    removeChannel: channelsAdapter.removeOne,
    replaceChannels: channelsAdapter.setAll,
    modifyAndUpdateChannels(state, action: PayloadAction<any>) {
      const { channels } = action.payload;
      const modifiedChannels = channels.map((channel: any) => {
        const newChannel: any = {};
        newChannel['name'] = channel.name ?? 'unknown';
        return newChannel;
      });
      channelsAdapter.upsertMany(state, modifiedChannels);
      return state;
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      channelsApi.endpoints.createChannel.matchFulfilled,
      (state, action) => {
        if (action.payload?.channelType === 'TH') {
          //@ts-ignore
          threadsSlice.caseReducers.addThread(state, action);
        } else {
          //@ts-ignore
          channelsSlice.caseReducers.addChannel(state, action);
        }
      }
    );
    builder.addMatcher(
      channelsApi.endpoints.createCustomerChannel.matchFulfilled,
      (state, action) => {
        channelsSlice.caseReducers.addChannels(state, action);
      }
    );
    builder.addMatcher(
      channelsApi.endpoints.editChannel.matchFulfilled,
      (state, action) => {
        if (action.payload?.channelType === 'TH') {
          //@ts-ignore
          threadsSlice.caseReducers.updateThread(state, action);
        } else {
          //@ts-ignore
          channelsSlice.caseReducers.updateChannel(state, action);
        }
      }
    );
    builder.addMatcher(
      channelsApi.endpoints.makeMemberAsAdmin.matchFulfilled,
      (state, action) => {
        console.log(action.payload?.channelType, 'safeer');

        if (action.payload?.channelType === 'TH') {
          //@ts-ignore
          threadsSlice.caseReducers.updateThread(state, action);
        } else {
          //@ts-ignore
          channelsSlice.caseReducers.updateChannel(state, action);
        }
      }
    );
    builder.addMatcher(
      channelsApi.endpoints.getChannelMembers.matchFulfilled,
      (state, action) => {
        if (action.payload?.channelType === 'TH') {
          //@ts-ignore
          threadsSlice.caseReducers.updateThread(state, action);
        } else {
          //@ts-ignore
          channelsSlice.caseReducers.updateChannel(state, action);
        }
      }
    );
    builder.addMatcher(
      channelsApi.endpoints.changeAccessType.matchFulfilled,
      (state, action) => {
        if (action.payload?.channelType === 'TH') {
          //@ts-ignore
          threadsSlice.caseReducers.updateThread(state, action);
        } else {
          //@ts-ignore
          channelsSlice.caseReducers.updateChannel(state, action);
        }
      }
    );
    builder.addMatcher(
      channelsApi.endpoints.removeChannelMember.matchFulfilled,
      (state, action) => {
        if (action.payload?.channelType === 'TH') {
          //@ts-ignore
          threadsSlice.caseReducers.updateThread(state, action);
        } else {
          //@ts-ignore
          channelsSlice.caseReducers.updateChannel(state, action);
        }
      }
    );
    builder.addMatcher(
      channelsApi.endpoints.leaveChannel.matchFulfilled,
      (state, action) => {
        if (action.payload?.channelType === 'TH') {
          //@ts-ignore
          threadsSlice.caseReducers.updateThread(state, action);
        } else {
          //@ts-ignore
          channelsSlice.caseReducers.updateChannel(state, action);
        }
      }
    );
    builder.addMatcher(
      channelsApi.endpoints.addChannelMembers.matchFulfilled,
      (state, action) => {
        if (action.payload?.channelType === 'TH') {
          //@ts-ignore
          threadsSlice.caseReducers.updateThread(state, action);
        } else {
          //@ts-ignore
          channelsSlice.caseReducers.updateChannel(state, action);
        }
      }
    );
    builder.addMatcher(
      channelsApi.endpoints.deleteChannel.matchFulfilled,
      (state, action) => {
        if (action.payload?.channelType === 'TH') {
          //@ts-ignore
          threadsSlice.caseReducers.removeChannel(
            state,
            action.payload.channelId
          );
        } else {
          //@ts-ignore
          channelsSlice.caseReducers.removeChannel(
            state,
            action.payload.channelId
          );
        }
      }
    );
  },
});

export const {
  addChannel,
  addChannels,
  updateChannel,
  updateChannels,
  updateChannelsPropsById,
  replaceChannels,
  modifyAndUpdateChannels,
  removeChannel,
} = channelsSlice.actions;

export const getChannelsSliceState = (
  rootState: RootState
): EntityState<Channel> => rootState[channelsSlice.name];

export const ChannelsReducer = channelsSlice.reducer;
