import {
  customerProfileSummaryRequestQueue,
  RequestPriority,
} from './request-queue';
import {
  FetchCustomerProfileRequest,
  FetchCustomerProfileResponse,
} from '@zonofi/zono-money-store';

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
    return customerProfileSummaryRequestQueue.enQueue(
      () => getFieldOpsCustomerProfileDetails(payload).unwrap(),
      { priority, id }
    );
  };
}
