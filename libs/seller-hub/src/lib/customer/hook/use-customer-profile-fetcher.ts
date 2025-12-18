import {
  getWorkspaceId,
  ProductsRequest,
  useAppSelector,
  useGetFieldOpsCustomerProfileDetailsMutation,
  useGetProductsByCustomerMutation,
} from '@zonofi/zono-money-store';
import {
  createCatalogListEnqueuer,
  createCustomerProfileEnqueuer,
} from '../../helper';
import { RequestPriority } from '../../queue/request/request-queue';

export function useCustomerProfileFetcher() {
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const [getProfileMutation] = useGetFieldOpsCustomerProfileDetailsMutation();
  const [getCatalogListMutation] = useGetProductsByCustomerMutation();

  const enqueueCustomerProfile =
    createCustomerProfileEnqueuer(getProfileMutation);

  const enqueueCatalogList = createCatalogListEnqueuer(getCatalogListMutation);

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

  const fetchCatalogListLowPriority = (payload: ProductsRequest) =>
    enqueueCatalogList(payload, RequestPriority.LOW, payload.params.customerId);

  const fetchCatalogListHighPriority = (payload: ProductsRequest) =>
    enqueueCatalogList(
      payload,
      RequestPriority.HIGH,
      payload.params.customerId
    );

  return {
    fetchProfileHighPriority,
    fetchProfileLowPriority,
    fetchCatalogListHighPriority,
    fetchCatalogListLowPriority,
  };
}
