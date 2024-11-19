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
  const issueThreadsIds = new Set(customerIssueThreadsMap?.[customerId] || []);
  const allIssues = getAllIssueThreads(store.getState());
  const unreadMessageCount = getUnreadMesssageCount(store.getState());

  // Convert Set to Array when mapping
  const issueThreads = Array.from(issueThreadsIds).map(
    (threadId) => allIssues?.[threadId]
  );

  // Use Set for unreadCount calculation to ensure unique thread IDs
  const unreadCount = Array.from(issueThreadsIds).reduce(
    (acc, threadId) => acc + (unreadMessageCount?.[threadId]?.count ?? 0),
    0
  );

  return { issueThreads, unreadCount };
};
