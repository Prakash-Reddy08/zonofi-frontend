import {
  FetchCustomerProfileRequest,
  FetchCustomerProfileResponse,
  ProductListResponse,
  ProductsRequest,
} from '@zonofi/zono-money-store';
import { customApiQueue, RequestPriority } from './request-queue';

/**
 * Wraps the RTK mutation call inside the queue.
 */
export function createCustomerProfileEnqueuer(
  getFieldOpsCustomerProfileDetails: any
) {
  return function enqueueCustomerProfile(
    payload: FetchCustomerProfileRequest,
    priority: RequestPriority,
    id?: string
  ): Promise<FetchCustomerProfileResponse> {
    return customApiQueue.enQueue(
      () => getFieldOpsCustomerProfileDetails(payload).unwrap(),
      { priority, id }
    );
  };
}

export const createCatalogListEnqueuer = (getCatalogList: any) => {
  return function enqueueCatalogList(
    payload: ProductsRequest,
    priority: RequestPriority,
    id?: string
  ): Promise<ProductListResponse> {
    return customApiQueue.enQueue(() => getCatalogList(payload).unwrap(), {
      priority,
      id,
    });
  };
};
