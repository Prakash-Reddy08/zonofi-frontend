import { dispatch, OrderApi, tripApi } from '@zonofi/zono-money-store';
import { registerTask, TaskHandler } from '../queue/offline/task-registry';
import { OfflineTaskType } from '../queue/offline/types';
import {
  convertCheckInPayload,
  convertCheckOutPayload,
  convertOrderPayload,
} from './task-payload';

const checkInHandler: TaskHandler<OfflineTaskType.CHECK_IN> = async (
  payload,
  customer,
  ctx
) => {
  const checkInPayload = convertCheckInPayload(
    payload,
    customer?.customerId ?? ''
  );
  const response = await dispatch(
    tripApi.endpoints.tripCheckin.initiate(checkInPayload)
  ).unwrap();
  ctx.checkInId = response.id;
  return response;
};

registerTask(OfflineTaskType.CHECK_IN, checkInHandler);

const checkOutHandler: TaskHandler<OfflineTaskType.CHECK_OUT> = async (
  payload,
  customer,
  ctx
) => {
  const checkOutPayload = convertCheckOutPayload(
    payload,
    customer?.customerId ?? '',
    ctx
  );
  dispatch(tripApi.endpoints.tripCheckout.initiate(checkOutPayload)).unwrap();
  ctx.checkInId = undefined;
};

registerTask(OfflineTaskType.CHECK_OUT, checkOutHandler);

const placeOrderHandler: TaskHandler<OfflineTaskType.PLACE_ORDER> = async (
  payload,
  customer
) => {
  const orderPayload = convertOrderPayload(payload, customer?.customerId ?? '');
  dispatch(OrderApi.endpoints.addItemToActiveOrder.initiate(orderPayload))
    .unwrap()
    .then(() => {
      if (payload.doCheckout) {
        const poFileId = payload.poFileId ?? '';
        dispatch(
          OrderApi.endpoints.checkoutOrders.initiate({
            customerId: customer?.customerId || '',
            sellerWorkspaceId: orderPayload?.sellerWorkspaceId,
            poFileIds: [poFileId],
          })
        );
      }
    });
};

registerTask(OfflineTaskType.PLACE_ORDER, placeOrderHandler);
