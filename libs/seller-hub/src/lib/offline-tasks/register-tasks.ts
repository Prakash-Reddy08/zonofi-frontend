import {
  AddItemToActiveOrderResponse,
  clearCartByCustomer,
  dispatch,
  OfflineTaskType,
  OrderApi,
  tripApi,
} from '@zonofi/zono-money-store';
import { registerTask, TaskHandler } from '../queue/offline/task-registry';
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
  ctx['checkInId'] = response.id;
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
  await dispatch(
    tripApi.endpoints.tripCheckout.initiate(checkOutPayload)
  ).unwrap();
  ctx.checkInId = undefined;
};

registerTask(OfflineTaskType.CHECK_OUT, checkOutHandler);

const placeOrderHandler: TaskHandler<OfflineTaskType.PLACE_ORDER> = async (
  payload = {},
  customer,
  ctx
) => {
  console.log('context updated by checkIn : ', ctx);
  const customerId = customer?.customerId ?? '';
  const orderPayload = convertOrderPayload(customerId);
  let response: AddItemToActiveOrderResponse | undefined = undefined;
  if (!orderPayload || orderPayload?.lines.length === 0) return;
  if (!payload.itemsSynced) {
    response = await dispatch(
      OrderApi.endpoints.addItemToActiveOrder.initiate({
        customerId: customer?.customerId || '',
        sellerWorkspaceId: orderPayload?.sellerWorkspaceId || '',
        lines:
          orderPayload?.lines.map(({ productVariantId, quantity = 0 }) => ({
            productVariantId,
            quantity,
            operator: 'add',
          })) ?? [],
      })
    ).unwrap();
  }

  const poFileId =
    response?.orders?.[0]?.pofileId || orderPayload?.poFileId || '';
  await dispatch(
    OrderApi.endpoints.checkoutOrders.initiate({
      customerId,
      sellerWorkspaceId: orderPayload?.sellerWorkspaceId || '',
      poFileIds: [poFileId],
    })
  ).unwrap();
  dispatch(clearCartByCustomer(customerId));
};

registerTask(OfflineTaskType.PLACE_ORDER, placeOrderHandler);
