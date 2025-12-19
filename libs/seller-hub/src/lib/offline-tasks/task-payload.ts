import {
  AddItemToActiveOrderRequest,
  getBeatPlanScheduleIds,
  getClockInInfo,
  getUserData,
  getWorkspaceId,
  store,
  TripCheckinRequest,
  TripCheckoutRequest,
  OfflineCheckOutRequest,
  OfflineExecutionContext,
  TripCheckInLocation,
  CustomerCart,
} from '@zonofi/zono-money-store';
import { isNull } from 'lodash';

const getCommonValues = () => {
  const workspaceId = getWorkspaceId(store.getState());
  const teamMemberId = getUserData(store.getState()).inviteId ?? '';
  const tripId = getClockInInfo(store.getState())?.tripId ?? '';

  return { workspaceId, teamMemberId, tripId };
};

export const convertCheckInPayload = (
  payload: TripCheckInLocation,
  customerId: string
): TripCheckinRequest => {
  const { workspaceId, teamMemberId, tripId } = getCommonValues();
  const { beatPlanScheduleCustomerId, beatPlanScheduleRouteId } =
    getBeatPlanScheduleIds(store.getState());

  return {
    params: {
      sellerWorkspaceId: workspaceId,
    },
    body: {
      teamMemberId,
      customer_Id: customerId,
      checkInLocation: { ...payload },
      tripId,
      beatPlanScheduleRouteId: isNull(beatPlanScheduleRouteId)
        ? ''
        : beatPlanScheduleRouteId,
      beatPlanScheduleCustomerId: isNull(beatPlanScheduleCustomerId)
        ? ''
        : beatPlanScheduleCustomerId,
    },
  };
};

export const convertCheckOutPayload = (
  payload: OfflineCheckOutRequest,
  customerId: string,
  ctx: OfflineExecutionContext
): TripCheckoutRequest => {
  const { workspaceId, teamMemberId } = getCommonValues();

  const visitId = (payload.checkInId || ctx.checkInId) ?? '';

  return {
    params: {
      sellerWorkspaceId: workspaceId,
    },
    body: {
      teamMemberId,
      customer_Id: customerId,
      visitId,
    },
  };
};

export const convertOrderPayload = (
  payload: CustomerCart,
  customerId: string
): AddItemToActiveOrderRequest => {
  const { lines } = payload;
  const { workspaceId } = getCommonValues();
  return {
    customerId: customerId,
    sellerWorkspaceId: workspaceId,
    lines: lines.map(({ productVariantId, quantity = 0 }) => ({
      productVariantId,
      quantity,
      ...(quantity !== 0 ? { operator: 'add' } : {}),
    })),
  };
};
