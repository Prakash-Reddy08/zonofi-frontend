import {
  ChatActionType,
  OrderImportSourceEnum,
  dispatch,
  updateChatActionDrawer,
} from '@zonofi/seller-rtk-store';
import { InvoiceMessage, OrderMessage } from '../schema';

export const onViewOrder = (data: OrderMessage | InvoiceMessage) => {
  dispatch(
    updateChatActionDrawer({
      open: true,
      type: ChatActionType.VIEW_ORDER,
      entityId:
        data?.orderType === OrderImportSourceEnum.MANUAL
          ? String(data?.orderId)
          : data?.poFileId || (data as OrderMessage)?.poNumber,
      customerId: data?.inviteId || '',
    })
  );
};

export const onUploadInvoice = (data: OrderMessage) => {
  dispatch(
    updateChatActionDrawer({
      open: true,
      type: ChatActionType.CREATE_INVOICE,
      entityId: String(data?.orderId),
      customerId: data?.inviteId || '',
    })
  );
};

export const onViewInvoice = (data: InvoiceMessage) => {
  dispatch(
    updateChatActionDrawer({
      open: true,
      type: ChatActionType.VIEW_INVOICE,
      entityId: data?.invoiceId,
      customerId: data?.inviteId || '',
    })
  );
};
