import {
  FetchCustomerProfileRequest,
  FetchCustomerProfileResponse,
  ProductListResponse,
  ProductsRequest,
} from '@zonofi/zono-money-store';
import { RequestPriority } from '../queue/request/request-queue';
import { customApiQueue } from '../queue/request';

/**
 * Wraps the RTK mutation call inside the queue.
 */
export function createCustomerProfileEnqueuer(
  getFieldOpsCustomerProfileDetails: any
) {
  return function enqueueCustomerProfile(
    payload: FetchCustomerProfileRequest,
    priority: RequestPriority = RequestPriority.LOW,
    id?: string
  ): Promise<FetchCustomerProfileResponse> {
    return customApiQueue.enqueueRequest(
      () => getFieldOpsCustomerProfileDetails(payload).unwrap(),
      {
        priority,
        id,
        dedupeKey: `customer-profile:${payload.customerId}`,
      }
    );
  };
}

export const createCatalogListEnqueuer =
  (getCatalogList: any) =>
  (
    payload: ProductsRequest,
    priority: RequestPriority = RequestPriority.LOW
  ): Promise<ProductListResponse> => {
    return customApiQueue.enqueueRequest(
      () => getCatalogList(payload).unwrap(),
      {
        priority,
        dedupeKey: `catalog:${payload.customerId}`,
      }
    );
  };
