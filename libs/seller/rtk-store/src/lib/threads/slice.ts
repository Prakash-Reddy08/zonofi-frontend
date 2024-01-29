import {
  createEntityAdapter,
  createSelector,
  createSlice,
  EntityState,
  PayloadAction,
} from '@reduxjs/toolkit';
import { ThreadTypesEnum } from '@zonofi/shared';
import { channelsApi } from '../channels';
import { RootState } from '../root';
import { threadsApi } from './api';
import { ThreadOld } from './model';

export const threadsAdapter = createEntityAdapter<ThreadOld>({
  selectId: (thread) => thread?.id,
});

export const threadsSlice = createSlice({
  name: 'threads',
  initialState: threadsAdapter.getInitialState(),
  reducers: {
    replaceThreads: threadsAdapter.setAll,
    //   addThreads: threadsAdapter.addOne,
    addThread: threadsAdapter.addOne,
    //updateThread: threadsAdapter.upsertOne,
    removeThread: threadsAdapter.removeOne,
    updateThreads: threadsAdapter.upsertMany,
    addThreads(state, action: PayloadAction<ThreadOld[]>) {
      threadsAdapter.upsertMany(state, action.payload);
      return state;
    },
    updateThread(state, action: PayloadAction<any>) {
      threadsAdapter.upsertOne(state, action.payload);
      return state;
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      threadsApi.endpoints.getThreads.matchFulfilled,
      (state, action) => {
        threadsSlice.caseReducers.addThreads(state, action);
      }
    );
    builder.addMatcher(
      channelsApi.endpoints.createOldChannel.matchFulfilled,
      (state, action) => {
        if (action.payload?.channelType === 'TH') {
          threadsSlice.caseReducers.addThread(
            state,
            getThread(action.payload, action.type)
          );
        }
      }
    );
    builder.addMatcher(
      channelsApi.endpoints.editChannel.matchFulfilled,
      (state, action) => {
        if (action.payload?.channelType === 'TH') {
          threadsSlice.caseReducers.updateThread(
            state,
            getThread(action.payload, action.type)
          );
        }
      }
    );
    builder.addMatcher(
      channelsApi.endpoints.makeMemberAsAdmin.matchFulfilled,
      (state, action) => {
        if (action?.payload?.channelType === 'TH') {
          threadsSlice.caseReducers.updateThread(
            state,
            getThread(action.payload, action.type)
          );
        }
      }
    );
    builder.addMatcher(
      channelsApi.endpoints.changeAccessType.matchFulfilled,
      (state, action) => {
        if (action.payload?.channelType === 'TH') {
          threadsSlice.caseReducers.updateThread(
            state,
            getThread(action.payload, action.type)
          );
        }
      }
    );
    builder.addMatcher(
      channelsApi.endpoints.removeChannelMemberOld.matchFulfilled,
      (state, action) => {
        if (action.payload?.channelType === 'TH') {
          threadsSlice.caseReducers.updateThread(
            state,
            getThread(action.payload, action.type)
          );
        }
      }
    );
    builder.addMatcher(
      channelsApi.endpoints.leaveChannelOld.matchFulfilled,
      (state, action) => {
        if (action.payload?.channelType === 'TH') {
          threadsSlice.caseReducers.updateThread(
            state,
            getThread(action.payload, action.type)
          );
        }
      }
    );
    builder.addMatcher(
      channelsApi.endpoints.addChannelMembers.matchFulfilled,
      (state, action) => {
        if (
          action.payload?.channelType === 'TH' &&
          action.payload?.channelSubType === ThreadTypesEnum.IssueThread
        ) {
          threadsSlice.caseReducers.updateThread(
            state,
            getThread(action.payload, action.type)
          );
        }
      }
    );
    builder.addMatcher(
      channelsApi.endpoints.deleteChannel.matchFulfilled,
      (state, action) => {
        if (action.payload?.channelType === 'TH') {
          threadsSlice.caseReducers.removeThread(
            state,
            action.payload.channelId
          );
        }
      }
    );
  },
});
export const {
  addThreads,
  updateThread,
  updateThreads,
  removeThread,
  replaceThreads,
  addThread,
} = threadsSlice.actions;

const getThread = (channel: any, type: string) => {
  return {
    payload: channel as ThreadOld,
    type: type,
  };
};
