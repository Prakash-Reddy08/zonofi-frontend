import {
  ActiveOrderLine,
  OfflineCurrentCustomerMetadata,
  TripVisitResponse,
} from '@zonofi/zono-money-store';

export enum OfflineTaskType {
  CHECK_IN = 'CHECK_IN',
  CHECK_OUT = 'CHECK_OUT',
  PLACE_ORDER = 'PLACE_ORDER',
}

export interface OfflineCheckInRequest {
  location: { lat: string; lng: string; address?: string; pincode?: string };
}

export interface OfflineCheckOutRequest {
  checkInId?: string;
}

export interface OfflineOrderRequest {
  poFileId?: string;
  orderAmount?: number;
  orderId?: number;
  tax?: number;
  lines: ActiveOrderLine[];
  doCheckout?: boolean;
}

export interface OfflineTaskPayloadMap {
  [OfflineTaskType.CHECK_IN]: OfflineCheckInRequest;
  [OfflineTaskType.CHECK_OUT]: OfflineCheckOutRequest;
  [OfflineTaskType.PLACE_ORDER]: OfflineOrderRequest;
}

export interface OfflineTaskResultMap {
  [OfflineTaskType.CHECK_IN]: TripVisitResponse;
  [OfflineTaskType.CHECK_OUT]: void;
  [OfflineTaskType.PLACE_ORDER]: void;
}

export interface OfflineExecutionContext {
  checkInId?: string;
}

export type PersistedTask<T extends OfflineTaskType = OfflineTaskType> = {
  id: string;
  type: T;
  entityKey?: string;
  payload: OfflineTaskPayloadMap[T];
  customerMetadata?: OfflineCurrentCustomerMetadata;
  retries: number;
  timestamp: number;
};

export interface PersistedOfflineQueue {
  queue: PersistedTask[];
  context: Record<string, any>;
}

export interface OfflineTaskMeta
  extends Partial<OfflineCurrentCustomerMetadata> {
  id: string;
  timestamp: number;
}
