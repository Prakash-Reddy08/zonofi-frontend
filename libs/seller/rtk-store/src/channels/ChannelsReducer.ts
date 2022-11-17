import {
  createEntityAdapter,
  createSlice,
  EntityState,
  PayloadAction,
  Reducer,
} from '@reduxjs/toolkit';
import _ from 'lodash';
import { RootState } from '../root';
import { Channel } from './model';
import { channelParser } from './parser';

export const channelsAdapter = createEntityAdapter<Channel>({
  selectId: (channel) => channel?.id,
});
const initialState = channelsAdapter.getInitialState();

export const channelsSlice = createSlice({
  name: 'channelsData',
  initialState: initialState,
  reducers: {
    addChannel: channelsAdapter.addOne,
    addChannels: channelsAdapter.addMany,
    updateChannel: channelsAdapter.upsertOne,
    updateChannelsLatestSentMessageTime: channelsAdapter.upsertMany,
    updateChannels(state, action: PayloadAction<Channel[]>) {
      const channels: Channel[] = [];
      action?.payload.forEach((item) => {
        const oldChannel = state.entities[item.id];
        const channel = channelParser(item, oldChannel);
        channels.push(channel);
      });
      channelsAdapter.upsertMany(state, channels);
    },
    removeChannel: channelsAdapter.removeOne,
    replaceChannels: channelsAdapter.setAll,
    modifyAndUpdateChannels(state, action: PayloadAction<any>) {
      console.log('in get groups success', state, action);
      const { channels } = action.payload;
      const modifiedChannels = channels.map((channel: any) => {
        const newChannel: any = {};
        newChannel['name'] = channel.name ?? 'unknown';
        return newChannel;
      });
      console.log('before upsert', modifiedChannels);
      channelsAdapter.upsertMany(state, modifiedChannels);
      console.log('state', state);
      return state;
    },
    getChannelsFailed(state, action: PayloadAction<string>) {
      console.log('in get groups failure', state, action);
    },
  },
});

/** Thunks */

export const {
  addChannel,
  addChannels,
  updateChannel,
  updateChannels,
  updateChannelsLatestSentMessageTime,
  replaceChannels,
  modifyAndUpdateChannels,
  getChannelsFailed,
  removeChannel,
} = channelsSlice.actions;

export const getChannelsSliceState = (
  rootState: RootState
): EntityState<Channel> => rootState[channelsSlice.name];

// export const getAllChannelIds = createSelector(
//   getChannelsSliceState,
//   (state) => state.ids
// );
export default channelsSlice.reducer as Reducer<typeof initialState>;
