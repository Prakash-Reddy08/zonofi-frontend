//@ts-nocheck
import { threadsAdapter } from './slice';
import { RootState, store } from '../../lib';
import _ from 'lodash';

export const threadsSelectors = threadsAdapter.getSelectors(
  (state: RootState) => state.threads
);

export const getAllThreads = () => {
  const store1 = store?.getState();
  const allthreads = threadsSelectors.selectAll(store1);
  return allthreads;
};

export const getThreadById = (id: string) => {
  return threadsSelectors.selectById(store.getState(), id);
};

export const getAllThreadsIds = () => {
  return threadsSelectors.selectIds(store.getState());
};
