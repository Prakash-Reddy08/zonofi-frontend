import { threadsAdapter } from './slice';
import { RootState, store } from '../../lib';
import _ from 'lodash';

export const threadsSelectors = threadsAdapter.getSelectors(
  (state: RootState) => state.threads
);

export const getAllThreads = () => {
  return threadsSelectors.selectAll(store.getState());
};

export const getThreadById = (id: string) => {
  return threadsSelectors.selectById(store.getState(), id);
};

export const getAllThreadsIds = () => {
  return threadsSelectors.selectIds(store.getState());
};
