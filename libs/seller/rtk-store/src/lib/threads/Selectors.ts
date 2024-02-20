import { replaceThreads, threadsAdapter, updateThreads } from './slice';
import {
  dispatch,
  RootState,
  store,
  ThreadOld,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import moment from 'moment';

export const threadsSelectors = threadsAdapter.getSelectors(
  (state: RootState) => state.threads
);

export const getAllThreadsOld = () => {
  return threadsSelectors.selectAll(store.getState());
};

export const getThreadById = (id: string) => {
  return threadsSelectors.selectById(store.getState(), id);
};

export const getAllThreadsIds = () => {
  return threadsSelectors.selectIds(store.getState());
};

export const updateUnreadMessageCountsThreads = (payload: any) => async () => {
  const unreadMessageCounts = payload;

  const threads: ThreadOld[] = [];
  Object.entries(unreadMessageCounts).forEach(([key, value]) => {
    if (value) {
      const threadById = threadsSelectors.selectById(store.getState(), key);
      if (threadById)
        threads.push({
          ...threadById,
          unreadMessageCount: parseInt(value as string),
        });
    }
  });

  dispatch(updateThreads(threads));
};

export const getThreadsSorted = () => {
  const threads = threadsSelectors.selectAll(store.getState());

  const sortedThreads = _.orderBy(
    threads,
    [
      (channel) => {
        return channel?.latestMessageTime || '';
      },
      (channel) => {
        return channel?.latestSentMessageTime || '';
      },
      (channel) => {
        return channel?.unreadMessageCount ? channel?.unreadMessageCount : '';
      },
      (channel) => {
        return channel?.updatedDate ? moment(channel?.updatedDate) : '';
      },
    ],
    ['desc', 'desc', 'desc']
  );

  dispatch(replaceThreads(sortedThreads));

  return sortedThreads;
};

export const unreadMessageCountThread = () => {
  const threads = threadsSelectors.selectAll(store.getState());
  //let countState = 0;
  if (threads) {
    threads.forEach((el) => {
      if (el?.unreadMessageCount && el?.unreadMessageCount > 0) {
        //countState++;
      }
    });
    //TODO
    //dispatch(updateTotalThreadUnreadCount(countState));
  }
};
