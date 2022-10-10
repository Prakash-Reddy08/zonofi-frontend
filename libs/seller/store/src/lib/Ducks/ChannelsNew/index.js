import { default as channelsData } from './ChannelsReducer';
import { combineReducers } from '@reduxjs/toolkit';
import ChannelsInfoSlice from './ChannelsInfoSlice';
// import ChannelsInfoSlice from './ChannelsInfoSlice';
export * as channelsOperations from './Operations';

export * from './Selectors';
export * from './Types';

export * from './model';
export const channelsReducer = combineReducers({
  channels: channelsData,
  channelsInfo: ChannelsInfoSlice,
});
