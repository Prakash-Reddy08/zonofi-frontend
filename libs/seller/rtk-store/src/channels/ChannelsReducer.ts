import {
  createEntityAdapter,
  createSelector,
  createSlice,
  EntityState,
  PayloadAction,
  Reducer,
} from '@reduxjs/toolkit';
import { RootState } from '../root';
import { Channel } from '../workspace';
import { channel } from './model';
import { channelParser } from './parser';

export const channelsAdapter = createEntityAdapter<channel>({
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
    updateChannels(state, action: PayloadAction<Channel[]>) {
      const channels: channel[] = [];
      action?.payload.forEach((item) => {
        const oldChannel = state.entities[item.id];
        //@ts-ignore
        const channel: channel = channelParser(item, oldChannel);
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
        // newChannel['channelID'] = group.channelID;
        // newChannel['groupID'] = group.channelID;
        // newChannel['creatorID'] = group.creatorID;
        newChannel['name'] = channel.name ?? 'unknown';
        // newChannel['groupType'] = group.groupType;
        // newChannel['membersCount'] = 0;
        // newChannel['avatar'] = group.profile_pic;
        // newChannel['createdAt'] = moment(group.createdAt).valueOf();
        // newChannel['updatedAt'] = moment().valueOf();
        // newChannel['location'] = [];
        // newChannel['chatChannel'] =
        //   isRefresh && state.entities[group._id]
        //     ? state.entities[group._id].chatChannel
        //     : {
        //         channelID: group.channelID,
        //         unreadMessageCount: 0,
        //         latestMessageId: null,
        //       };
        // newChannel['latestMessageTime'] =
        //   isRefresh && state.entities[group._id]
        //     ? state.entities[group._id].latestMessageTime
        //     : '';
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
  replaceChannels,
  modifyAndUpdateChannels,
  getChannelsFailed,
  removeChannel,
} = channelsSlice.actions;

export const getChannelsSliceState = (
  rootState: RootState
): EntityState<channel> => rootState[channelsSlice.name];

// export const getAllChannelIds = createSelector(
//   getChannelsSliceState,
//   (state) => state.ids
// );
export default channelsSlice.reducer as Reducer<typeof initialState>;
