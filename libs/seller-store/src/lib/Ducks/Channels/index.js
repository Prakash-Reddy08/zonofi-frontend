import { default as channelsData } from './ChannelsSlice';
import { combineReducers } from '@reduxjs/toolkit';
import ChannelsInfoSlice from './ChannelsInfoSlice';
export * as channelsOperations from './Operations';

export { channelsSlice } from './ChannelsSlice';

export const channelsReducer = combineReducers({
  channels: channelsData,
  channelsInfo: ChannelsInfoSlice,
});
