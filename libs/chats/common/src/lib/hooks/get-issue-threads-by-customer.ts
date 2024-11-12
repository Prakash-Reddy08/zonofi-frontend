import {
  useAppSelector,
  getCustomerIssueThreadsMap,
  getAllIssueThreads,
} from '@zonofi/seller-rtk-store';

export const useGetIssueThreadsByCustomer = ({
  customerId,
}: {
  customerId: string;
}) => {
  const customerIssueThreadsMap = useAppSelector(getCustomerIssueThreadsMap);
  const issueThreadsIds = customerIssueThreadsMap?.[customerId] || [];
  const allIssues = useAppSelector(getAllIssueThreads);
  const issueThreads = issueThreadsIds.map((threadId) => allIssues?.[threadId]);

  return { issueThreads };
};
