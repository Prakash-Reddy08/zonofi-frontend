import {
  getWorkspaceId,
  useAppSelector,
  useGetFieldOpsCustomerProfileDetailsMutation,
} from '@zonofi/zono-money-store';
import { RequestPriority } from '../../helper/request-queue';
import { createCustomerProfileEnqueuer } from '../../helper';

export function useCustomerProfileFetcher() {
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const [getProfileMutation] = useGetFieldOpsCustomerProfileDetailsMutation();

  const enqueueCustomerProfile =
    createCustomerProfileEnqueuer(getProfileMutation);

  // For user clicking a customer card → should always get result ASAP
  const fetchProfileHighPriority = (customerId: string) =>
    enqueueCustomerProfile(
      {
        sellerWorkspaceId,
        customerId,
        params: { pageNo: 1, pageSize: 200, inviteIds: [customerId] },
      },
      RequestPriority.HIGH,
      customerId
    );

  // For background sync → non-blocking
  const fetchProfileLowPriority = (customerId: string) =>
    enqueueCustomerProfile(
      {
        sellerWorkspaceId,
        customerId,
        params: { pageNo: 1, pageSize: 200, inviteIds: [customerId] },
      },
      RequestPriority.LOW,
      customerId
    );

  return {
    fetchProfileHighPriority,
    fetchProfileLowPriority,
  };
}
