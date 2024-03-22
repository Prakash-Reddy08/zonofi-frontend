import { Drawer } from '@mui/material';
import {
  CreateOrderResponse,
  PoOrderDetailsResponse,
  dispatch,
  getChatActionDrawer,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  updateChatActionDrawer,
  useAppSelector,
  useGetOrderDetailsMutation,
  useGetTrackPODetailsMutation,
} from '@zonofi/seller-rtk-store';
import { ChatActionType, OrderStatusEnum } from '@zonofi/shared';
import React, { useEffect, useMemo, useState } from 'react';
import './view-order.scss';
import _ from 'lodash';
import {
  useGetIsUserPermitted,
  useGetLoggedInUserType,
} from '@zonofi/seller-utilities';
import { ApproveFooter } from './approve-footer';
import { OrderData, OrderDataLine } from './interface';
import { DetailsHeader } from './details-header';
import { SummarySection } from './summary-section';
import { OrderDetails } from './order-details';

export const ChatActionViewOrderDrawer: React.FC = () => {
  const loggedInUser = useGetLoggedInUserType();

  const [isEdit, setIsEdit] = useState(false);
  const [data, setData] = useState<OrderData>();

  const actionDrawer = useAppSelector(getChatActionDrawer);
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const [fetchOrder] = useGetOrderDetailsMutation();
  const [fetchPoFile] = useGetTrackPODetailsMutation();

  const { open, entityId: orderId, customerId } = actionDrawer;

  const onCloseActionDrawer = () => {
    dispatch(
      updateChatActionDrawer({
        open: false,
        type: ChatActionType.VIEW_ORDER,
        suggestions: [],
        entityId: null,
        customerId: undefined,
        timetoken: '',
      })
    );
    setData(undefined);
  };

  const getOrder = async () => {
    if (_.isNaN(Number(orderId))) {
      await fetchPoFile({
        workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
        body: {
          includeInvoice: true,
          includeTax: true,
          pofileId: String(orderId),
        },
      })
        .unwrap()
        .then((response) => {
          const data = extractDataFromPO(response);
          setData(data);
        });
    } else {
      fetchOrder({
        workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
        orderId: Number(orderId),
        dispatchFilters: false,
        body: {
          includeInvoice: true,
          includeTax: true,
          includeCustomer: true,
          includePromotions: true,
          customerId,
        },
      })
        .unwrap()
        .then((response) => {
          const data = extractDataFromOrder(response);
          setData(data);
        });
    }
  };

  useEffect(() => {
    if (open) getOrder();
    else setData(undefined);
  }, [orderId, open, isEdit]);

  const isCustomerPermittedToCreateOrder = useGetIsUserPermitted([
    'order_write',
  ]);
  const isCFAPermittedToCreateOrder = useGetIsUserPermitted([
    'sales_order_write',
  ]);

  const allowEdit = useMemo(() => {
    if (
      loggedInUser === 'distributor' &&
      data?.status === OrderStatusEnum.ADDING_ITEMS
    ) {
      return isCustomerPermittedToCreateOrder;
    }
    if (loggedInUser !== 'distributor' && data?.status === 'Submitted') {
      return isCFAPermittedToCreateOrder;
    }
    return false;
  }, [
    loggedInUser,
    data?.status,
    isCustomerPermittedToCreateOrder,
    isCFAPermittedToCreateOrder,
  ]);

  const shouldApproveBeRendered = useMemo(() => {
    if (loggedInUser !== 'distributor' && data?.status === 'Submitted') {
      return isCFAPermittedToCreateOrder && !isEdit;
    }
    return false;
  }, [loggedInUser, data?.status, isCFAPermittedToCreateOrder, isEdit]);

  return (
    <Drawer
      open={open}
      onClose={onCloseActionDrawer}
      anchor="right"
      PaperProps={{
        sx: { left: 520, overflowX: 'hidden', zIndex: 999999 },
      }}
      id="chat-drawer-root"
    >
      <main className="order-container">
        <DetailsHeader data={data} onClose={onCloseActionDrawer} />
        <SummarySection data={data} />
        <OrderDetails
          data={data}
          customerId={customerId}
          isEdit={isEdit}
          setIsEdit={setIsEdit}
          getOrder={getOrder}
          allowEdit={allowEdit}
          isPO={_.isNaN(Number(orderId))}
        />
        {shouldApproveBeRendered && (
          <ApproveFooter
            skuCount={Number(data?.skuCount || 0)}
            customerId={customerId}
            orderId={orderId}
            onClose={onCloseActionDrawer}
          />
        )}
      </main>
    </Drawer>
  );
};

const extractDataFromOrder = (data: CreateOrderResponse): OrderData => {
  const {
    skucount,
    discount,
    totalWithTax,
    invoiceSummary,
    createdAt,
    lines,
    id: orderId,
    poFile,
    status,
    refOrderNumber,
    taxAmount,
    customerName,
    customerId,
    total,
  } = data || {};
  const orderlines: OrderDataLine[] = lines?.map((line) => {
    const {
      productVariant,
      minOrderQty,
      quantity,
      unitPrice,
      linePriceWithTax,
      id: orderLineId,
      poFileLineId,

      discountedUnitPrice,
    } = line || {};
    return {
      skuCode: productVariant?.sku || '-',
      title: productVariant?.translations?.[0]?.name || '-',
      moq: minOrderQty,
      quantity,
      price: Number(unitPrice),
      total: Number(linePriceWithTax),
      orderId,
      orderLineId,
      poFileLineId,
      newQty: quantity,
      productVariantId: productVariant?.id,
      deleted: false,
      isEdited: false,

      discountedUnitPrice,
    };
  });

  return {
    skuCount: skucount?.toString(),
    discount: Number(discount),
    totalWithTax: Number(totalWithTax),
    invoiceNumber: '-',
    invoiceValue: Number(invoiceSummary?.totalAmount),
    createdDate: createdAt,
    lines: orderlines,
    importSource: poFile?.importSource,
    poFileId: poFile?.id,
    status:
      status === OrderStatusEnum.SUBMITTED_BY_CUSTOMER ? 'Submitted' : status,
    orderNumber: refOrderNumber,
    tax: Number(taxAmount),
    customerId,
    customerName,
    total: Number(total),
  };
};

const extractDataFromPO = (data: PoOrderDetailsResponse): OrderData => {
  const {
    skuCount,
    discount,
    totalWithTax,
    invoiceSummary,
    uploadedDate,
    lines,
    importSource,
    pofileId,
    orderState,
    refOrderNumber,
    tax,
    customerId,
    orderedBy,
    total,
  } = data || {};
  const polines: OrderDataLine[] = lines?.map((line) => {
    const {
      productVariant,
      MOQ,
      unitPrice,
      quantity,
      linePriceWithTax,
      orderId,
      orderLineId,
      poFileLineId,
      productVariantId,
      distributorProductName,
      uploadedQty,

      discountedUnitPrice,
    } = line || {};
    return {
      skuCode: productVariant?.sku || '-',
      title: productVariant?.translations?.[0]?.name || '',
      moq: MOQ || productVariant?.MOQ || 1,
      price: Number(unitPrice),
      quantity,
      total: Number(linePriceWithTax),
      orderId,
      orderLineId,
      poFileLineId,
      newQty: quantity,
      productVariantId,
      deleted: false,
      isEdited: false,
      uploadedName: distributorProductName,
      uploadedQty,

      discountedUnitPrice,
    };
  });

  return {
    skuCount: skuCount,
    discount: Number(discount),
    totalWithTax: Number(totalWithTax),
    invoiceNumber: '-',
    invoiceValue: Number(invoiceSummary?.totalAmount),
    createdDate: uploadedDate,
    lines: polines,
    importSource,
    poFileId: pofileId,
    status:
      orderState === OrderStatusEnum.SUBMITTED_BY_CUSTOMER
        ? 'Submitted'
        : orderState,
    orderNumber: refOrderNumber,
    tax: Number(tax),
    customerId,
    customerName: orderedBy,
    total: Number(total),
  };
};
