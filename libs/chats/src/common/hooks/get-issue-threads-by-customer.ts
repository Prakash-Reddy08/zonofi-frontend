import {
  useAppSelector,
  getCustomerIssueThreadsMap,
  getAllThreads,
} from '@zonofi/seller-rtk-store';

export const useGetIssueThreadsByCustomer = ({
  customerId,
}: {
  customerId: string;
}) => {
  const customerIssueThreadsMap = useAppSelector(getCustomerIssueThreadsMap);
  const issueThreadsIds = customerIssueThreadsMap?.[customerId] || [];
  const allThreads = useAppSelector(getAllThreads);
  const issueThreads = issueThreadsIds.map(
    (threadId) => allThreads?.[threadId]
  );

  return { issueThreads };
};
