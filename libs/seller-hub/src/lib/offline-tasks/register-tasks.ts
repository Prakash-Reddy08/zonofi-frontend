import {
  AddItemToActiveOrderResponse,
  clearCartByCustomer,
  CreatePaymentTransactionResponse,
  customerApi,
  dispatch,
  OfflineTaskType,
  OrderApi,
  paymentApi,
  tripApi,
} from '@zonofi/zono-money-store';
import { registerTask, TaskHandler } from '../queue/offline/task-registry';
import {
  convertCheckInPayload,
  convertCheckOutPayload,
  convertOrderPayload,
} from './task-payload';
import { isEmpty } from 'lodash';
import { UploadToS3 } from '@zonofi/common';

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
  customer
) => {
  const customerId = customer?.customerId ?? '';
  if (!customerId) return;

  const orderPayload = convertOrderPayload(customerId);
  if (!orderPayload || orderPayload.lines.length === 0) return;

  try {
    let poFileId = orderPayload.poFileId;

    if (!payload.itemsSynced) {
      const response = await dispatch(
        OrderApi.endpoints.addItemToActiveOrder.initiate({
          customerId,
          sellerWorkspaceId: orderPayload.sellerWorkspaceId || '',
          lines: orderPayload.lines.map(
            ({ productVariantId, quantity = 0 }) => ({
              productVariantId,
              quantity,
              operator: 'add',
            })
          ),
          source: 'whatsapp',
        })
      ).unwrap();

      poFileId = response?.orders?.[0]?.pofileId;
      payload.itemsSynced = true;
    }

    if (!poFileId) {
      throw new Error('Missing poFileId');
    }

    await dispatch(
      OrderApi.endpoints.checkoutOrders.initiate({
        customerId,
        sellerWorkspaceId: orderPayload.sellerWorkspaceId || '',
        poFileIds: [poFileId],
      })
    ).unwrap();

    dispatch(clearCartByCustomer(customerId));
  } catch (error) {
    throw error;
  }
};

registerTask(OfflineTaskType.PLACE_ORDER, placeOrderHandler);

const collectPaymentHandler: TaskHandler<
  OfflineTaskType.COLLECT_PAYMENT
> = async (payload, customer) => {
  let paymentRes: CreatePaymentTransactionResponse | undefined = undefined;
  let mediaRes: { presignedUrl: string } | undefined = undefined;
  if (isEmpty(payload?.data)) return;
  paymentRes = await dispatch(
    paymentApi.endpoints.createPaymentTransaction.initiate(payload?.data)
  ).unwrap();

  if (payload?.media?.length > 0 && paymentRes?.id) {
    const { media } = payload;
    const filesToUpload = media.filter(
      (file) => !(file?.uri as string)?.startsWith('https://')
    );
    const uploadPromises = filesToUpload.map(async (item, index) => {
      mediaRes = await dispatch(
        customerApi.endpoints.uploadWorkspaceDocuments.initiate({
          workspaceId: payload?.data?.sellerWorkspaceId,
          documentType: 'payment',
          entityId: paymentRes?.id,
          mimeType: item?.type || 'image/jpeg',
          subType: 'transactions',
          sequenceNo: index + 1,
        })
      ).unwrap();

      if (mediaRes?.presignedUrl && item.uri) {
        await UploadToS3(mediaRes.presignedUrl, {
          uri: item?.uri as string,
          type: item?.type || 'image/jpeg',
        });
      }
    });
    await Promise.all(uploadPromises);
  }
};

registerTask(OfflineTaskType.COLLECT_PAYMENT, collectPaymentHandler);
