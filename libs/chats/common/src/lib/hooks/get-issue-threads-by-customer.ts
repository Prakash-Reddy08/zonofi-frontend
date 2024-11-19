import {
  useAppSelector,
  getCustomerIssueThreadsMap,
  getAllIssueThreads,
  store,
  getUnreadMesssageCount,
} from '@zonofi/seller-rtk-store';

export const useGetIssueThreadsByCustomer = ({
  customerId,
}: {
  customerId: string;
}) => {
  const customerIssueThreadsMap = useAppSelector(getCustomerIssueThreadsMap);
  const issueThreadsIds = customerIssueThreadsMap?.[customerId] || [];
  const allIssues = getAllIssueThreads(store.getState());
  const unreadMessageCount = getUnreadMesssageCount(store.getState());
  const issueThreads = issueThreadsIds.map((threadId) => allIssues?.[threadId]);
  const unreadCount = issueThreadsIds.reduce(
    (acc, threadId) => (acc += unreadMessageCount?.[threadId]?.count ?? 0),
    0
  );

  return { issueThreads, unreadCount };
};
