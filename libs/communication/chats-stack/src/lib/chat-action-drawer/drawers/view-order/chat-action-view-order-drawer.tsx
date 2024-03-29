import {
  CreateOrderResponse,
  PoOrderDetailsResponse,
  closeChatActionDrawer,
  dispatch,
  getChatActionDrawer,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
  useGetOrderDetailsMutation,
  useGetTrackPODetailsMutation,
  useUpdateOrderByCfaMutation,
} from '@zonofi/seller-rtk-store';
import {
  ChatActionType,
  OrderStatusEnum,
  TableSkeleton,
  WarningModal,
} from '@zonofi/shared';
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
import { DrawerWrapper } from '../../drawer-wrapper';

export const ChatActionViewOrderDrawer: React.FC = () => {
  const loggedInUser = useGetLoggedInUserType();

  const [data, setData] = useState<OrderData>();
  const [editLineId, setEditLineId] = useState<number>(-1);
  const [showWarningModal, setShowWarningModal] = useState(false);

  const actionDrawer = useAppSelector(getChatActionDrawer);
  const { open, entityId: orderId, customerId } = actionDrawer;

  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const [fetchOrder, fetchOrderResponse] = useGetOrderDetailsMutation();
  const [fetchPoFile, fetchPoFileResponse] = useGetTrackPODetailsMutation();
  const [editOrder, editOrderResponse] = useUpdateOrderByCfaMutation();

  const onSaveChanges = (id: number) => {
    const selectedLine = data?.lines?.filter((line) => {
      return line?.productVariantId === id;
    })?.[0];

    let body: any = {
      customerId: customerId,
      lines: [
        {
          quantity: selectedLine?.newQty,
          productVariantId: selectedLine?.productVariantId,
        },
      ],
    };
    if (orderId) {
      body = { ...body, orderId: orderId };
    } else {
      body = {
        ...body,
        lines: [
          { ...body.lines?.[0], poFileLineId: selectedLine?.poFileLineId },
        ],
        poFileLineId: selectedLine?.poFileLineId,
      };
    }
    editOrder({
      workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
      body: body,
    });
  };

  const onDelete = () => {
    setShowWarningModal(true);
  };

  const onConfirmDelete = () => {
    const selectedLine = data?.lines?.filter((line) => {
      return line?.productVariantId === editLineId;
    })?.[0];
    console.log('selectedLine: ', selectedLine);
    let body: any = {
      customerId: customerId,
      lines: [
        {
          quantity: 0,
          productVariantId: selectedLine?.productVariantId,
        },
      ],
    };
    if (selectedLine?.poFileLineId) {
      body = {
        ...body,
        lines: [
          { ...body.lines?.[0], poFileLineId: selectedLine?.poFileLineId },
        ],
        poFileLineId: selectedLine?.poFileLineId,
      };
    } else {
      body = { ...body, orderId: orderId };
    }
    editOrder({
      workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
      body: body,
    });
  };

  const onCloseActionDrawer = () => {
    dispatch(closeChatActionDrawer());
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
      });
    }
  };

  const updateLines = (lines: OrderDataLine[]) => {
    setData({ ...data, lines: lines });
  };

  useEffect(() => {
    if (open) getOrder();
    else setData(undefined);
  }, [orderId, open]);

  useEffect(() => {
    if (fetchOrderResponse?.isSuccess && fetchOrderResponse?.data) {
      const data = extractDataFromOrder(fetchOrderResponse?.data);
      setData(data);
    }
  }, [fetchOrderResponse]);

  useEffect(() => {
    if (fetchPoFileResponse?.isSuccess && fetchPoFileResponse?.data) {
      const data = extractDataFromPO(fetchPoFileResponse?.data);
      setData(data);
    }
  }, [fetchPoFileResponse]);

  useEffect(() => {
    if (editOrderResponse?.isSuccess) {
      setEditLineId(-1);
      const newResponse = extractDataFromOrder(editOrderResponse?.data?.order);
      console.log('newResponse: ', newResponse);
      const newLines: OrderDataLine[] = data?.lines?.map((line) => {
        let temp;
        newResponse?.lines?.forEach((newLine) => {
          if (line?.productVariantId === newLine?.productVariantId) {
            temp = {
              ...newLine,
              moq: line?.moq,
            };
          } else {
            temp = line;
          }
        });
        return temp;
      });
      setData({
        ...data,
        ...newResponse,
        lines: [...newLines],
      });
    }
  }, [editOrderResponse]);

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
      return isCFAPermittedToCreateOrder;
    }
    return false;
  }, [loggedInUser, data?.status, isCFAPermittedToCreateOrder]);

  const isLoading = useMemo(() => {
    return fetchOrderResponse?.isLoading || fetchPoFileResponse?.isLoading;
  }, [fetchOrderResponse, fetchPoFileResponse]);

  console.log('data: ', data);

  return (
    <DrawerWrapper open={open} onClose={onCloseActionDrawer}>
      <main className="order-container">
        <DetailsHeader data={data} onClose={onCloseActionDrawer} />
        <SummarySection data={data} />
        {isLoading ? (
          <TableSkeleton columnCount={5} />
        ) : (
          <OrderDetails
            data={data}
            customerId={customerId}
            allowEdit={allowEdit}
            isPO={_.isNaN(Number(orderId))}
            onSave={onSaveChanges}
            updateLines={updateLines}
            editLineId={editLineId}
            setEditLineId={setEditLineId}
            onDelete={onDelete}
          />
        )}
        {shouldApproveBeRendered && (
          <ApproveFooter
            skuCount={Number(data?.skuCount || 0)}
            customerId={customerId}
            orderId={orderId}
            onClose={onCloseActionDrawer}
          />
        )}
      </main>
      <WarningModal
        show={showWarningModal}
        onClickClose={() => setShowWarningModal(false)}
        description={'Are you sure, you want to delete this product?'}
        btnLeftText={'Remove'}
        btnLeftOnClick={onConfirmDelete}
        btnRightText={'Cancel'}
        btnRightOnClick={() => setShowWarningModal(false)}
      />
    </DrawerWrapper>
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
      discountedLinePriceWithTax,
      promotionIds,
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

      discountedPrice: Number(discountedUnitPrice),
      discountedTotal: Number(discountedLinePriceWithTax),
      promotionIds: promotionIds,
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
      discountedLinePriceWithTax,
      promotionIds,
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

      discountedPrice: Number(discountedUnitPrice),
      discountedTotal: Number(discountedLinePriceWithTax),
      promotionIds: promotionIds,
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
