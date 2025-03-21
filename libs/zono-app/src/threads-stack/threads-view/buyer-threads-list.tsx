import React, { useMemo } from 'react';
import {
  getCustomerThreads,
  getGroupThreads,
  getIssueThreads,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { Strings } from '../../constants';
import { sortThreads } from '@zonofi/chats-common';
import { ThreadsList } from '../threads-list';

export const BuyerThreadsList: React.FC = () => {
  const customerThreads = useAppSelector(getCustomerThreads);
  const issueThreads = useAppSelector(getIssueThreads);
  const groupThreads = useAppSelector(getGroupThreads);

  const threads = useMemo(() => {
    const customerData = customerThreads?.length
      ? [
          {
            title: `${customerThreads.length} ${Strings.PRINCIPALS}`,
            data: sortThreads(customerThreads),
          },
        ]
      : [];

    const otherThreads = [...issueThreads, ...groupThreads];
    const threadData = otherThreads?.length
      ? [
          {
            title: `${otherThreads.length} ${Strings.THREADS}`,
            data: sortThreads(otherThreads),
          },
        ]
      : [];

    return [...customerData, ...threadData];
  }, [customerThreads, groupThreads, issueThreads]);

  return (
    <ThreadsList
      data={threads}
      type={null}
      isLoading={false}
      filtersApplied={false}
    />
  );
};
