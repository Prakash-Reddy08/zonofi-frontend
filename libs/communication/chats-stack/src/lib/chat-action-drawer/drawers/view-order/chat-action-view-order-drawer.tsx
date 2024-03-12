import { Drawer } from '@mui/material';
import {
  CreateOrderResponse,
  Line,
  PoOrderDetailsResponse,
  UpdatedLine,
  dispatch,
  getChatActionDrawer,
  getConfigByTableKey,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  updateChatActionDrawer,
  useAppSelector,
  useDeletePoFileMutation,
  useGetOrderDetailsMutation,
  useGetTrackPODetailsMutation,
  useUpdateActiveOrderItemMutation,
  useUpdateOrderByCfaMutation,
  useUpdateOrderMutation,
  useUpdatePOStatusMutation,
} from '@zonofi/seller-rtk-store';
import {
  ChatActionType,
  ThemeContext,
  getFormattedAmount,
  colors,
  OrderStatusEnum,
} from '@zonofi/shared';
import React, { useEffect, useMemo, useState } from 'react';
import './view-order.scss';
import _ from 'lodash';
import { COMMS_SVGS } from '@zonofi/communication-components';
import moment from 'moment';
import { OrderDataLine, ViewOrderTable } from './view-order-table';
import {
  useGetIsUserPermitted,
  useGetLoggedInUserType,
} from '@zonofi/seller-utilities';

interface OrderData {
  skuCount: string;
  discount: number;
  totalWithTax: number;
  invoiceNumber: string;
  invoiceValue: number;
  createdDate: string;
  lines: OrderDataLine[];
  importSource: string;
  poFileId: string;
  status: string;
  orderNumber?: string;
}

export const ChatActionViewOrderDrawer: React.FC = () => {
  const { theme } = React.useContext(ThemeContext);
  const loggedInUser = useGetLoggedInUserType();

  const [isEdit, setIsEdit] = useState(false);
  const [data, setData] = useState<OrderData>();

  const actionDrawer = useAppSelector(getChatActionDrawer);
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const [fetchOrder] = useGetOrderDetailsMutation();
  const [fetchPoFile] = useGetTrackPODetailsMutation();
  const [approveOrder, approveOrderResponse] = useUpdateOrderMutation();
  const [approvePo, approvePoResponse] = useUpdatePOStatusMutation();
  const [editOrderByCfa, cfaEditOrderResponse] = useUpdateOrderByCfaMutation();
  const [editOrderByCustomer, customerEditOrderResponse] =
    useUpdateActiveOrderItemMutation();
  const [deleteLinesByCustomer, customerDeleteLinesResponse] =
    useDeletePoFileMutation();
  const viewConfig = useAppSelector(getConfigByTableKey('chatActionViewOrder'));
  const editConfig = useAppSelector(
    getConfigByTableKey('chatActionViewOrderEdit')
  );

  const { open, orderId, customerId } = actionDrawer;

  const onCloseActionDrawer = () => {
    dispatch(
      updateChatActionDrawer({
        open: false,
        type: ChatActionType.VIEW_ORDER,
        suggestions: [],
        orderId: null,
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

  const onEditOrder = (orderId: string, lines: OrderDataLine[]) => {
    if (loggedInUser === 'cfa') {
      const updatedLines: UpdatedLine[] = lines?.map((line) => {
        const { productVariantId, newQty, poFileLineId } = line;
        const lineData: UpdatedLine = {
          productVariantId,
          quantity: newQty?.toString(),
        };
        if (poFileLineId) lineData.poFileLineId = poFileLineId;
        return lineData;
      });
      editOrderByCfa({
        workspaceId: workspaceId,
        body: {
          orderId: orderId,
          customerId: customerId,
          lines: updatedLines,
        },
      });
    } else if (loggedInUser === 'distributor') {
      const newLines = [...(data?.lines || [])];
      const updatedLines: Line[] = [];
      const deletedLines: string[] = [];

      newLines
        ?.filter((item) => item?.newQty !== item?.quantity)
        ?.forEach((line) => {
          if (line.deleted) {
            deletedLines.push(line?.poFileLineId || '');
          } else {
            const lineData: Line = {
              productVariantId: line?.productVariantId || 0,
              quantity: line?.deleted ? 0 : line?.newQty ?? line?.quantity ?? 0,
              operator: line?.newQty > (line.quantity || 0) ? 'plus' : 'minus',
            };
            if (line?.poFileLineId) lineData.poFileLineId = line.poFileLineId;
            updatedLines?.push(lineData);
          }
        });

      if (deletedLines?.length) {
        deleteLinesByCustomer({
          customerId: customerId,
          workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
          poFileLineIds: deletedLines,
          poFileId: data[0]?.poFileId,
          poFileImportSource: data?.importSource,
        });
      }
      if (updatedLines?.length) {
        editOrderByCustomer({
          sellerWorkspaceId:
            selectedPrincipal?.principalWorkspaceId || workspaceId,
          body: {
            customerId,
            lines: updatedLines,
            sellerWorkspaceId:
              selectedPrincipal?.principalWorkspaceId || workspaceId,
            poFileId: data[0]?.poFileId,
            source: data?.importSource,
          },
        });
      }
    }
  };

  const onSaveChanges = async () => {
    const groupedOrders: Record<string, OrderDataLine[]> = {};
    const updatedLines = data?.lines?.filter(
      (item) => item?.newQty !== item?.quantity
    );
    updatedLines.forEach((orderDataLine) => {
      const orderId = orderDataLine.orderId?.toString();
      if (groupedOrders[orderId]) {
        groupedOrders[orderId].push(orderDataLine);
      } else {
        groupedOrders[orderId] = [orderDataLine];
      }
    });

    await Promise.all(
      Object.entries(groupedOrders).map(([orderId, lines]) =>
        onEditOrder(orderId, lines)
      )
    );

    setIsEdit(false);
  };

  const summaryData = [
    { header: 'SKU Count', value: data?.skuCount || '0' },
    {
      header: 'Total Order Value',
      value: getFormattedAmount(data?.totalWithTax + data?.discount),
    },
    {
      header: '(-) Scheme Savings',
      value: getFormattedAmount(data?.discount),
      color: '#6BBE4E',
    },
    {
      header: '(+) Tax',
      value: getFormattedAmount(data?.totalWithTax || 0),
      color: '#EA0500',
    },
    {
      header: '(=) Net Order Value',
      value: getFormattedAmount(data?.totalWithTax),
      color: '#E6A000',
    },
    {
      header: 'Invoice Value',
      value: getFormattedAmount(data?.invoiceValue),
    },
  ];

  const columnConfig = isEdit ? editConfig : viewConfig;

  const handleApprove = () => {
    if (_.isNaN(Number(orderId))) {
      approvePo({
        sellerWorkspaceId:
          selectedPrincipal?.principalWorkspaceId || workspaceId,
        customerId: customerId,
        poFileId: orderId?.toString(),
        status: 'Approved',
      });
    } else {
      approveOrder({
        workspaceId: workspaceId,
        body: [
          {
            orderId: Number(orderId),
            status: OrderStatusEnum.APPROVED,
          },
        ],
      });
    }
  };

  useEffect(() => {
    if (open) getOrder();
    else setData(undefined);
  }, [orderId, open]);

  useEffect(() => {
    if (
      cfaEditOrderResponse?.isSuccess ||
      customerEditOrderResponse?.isSuccess ||
      customerDeleteLinesResponse?.isSuccess ||
      approvePoResponse?.isSuccess ||
      approveOrderResponse?.isSuccess
    ) {
      getOrder();
    }
  }, [
    approveOrderResponse,
    approvePoResponse,
    cfaEditOrderResponse,
    customerDeleteLinesResponse,
    customerEditOrderResponse,
  ]);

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
    if (loggedInUser === 'cfa' && data?.status === 'Submitted') {
      return isCFAPermittedToCreateOrder;
    }
    return false;
  }, [loggedInUser, data]);

  const shouldApproveBeRendered = useMemo(() => {
    if (
      loggedInUser === 'distributor' &&
      data?.status === OrderStatusEnum.ADDING_ITEMS
    ) {
      return isCustomerPermittedToCreateOrder;
    }
    if (loggedInUser === 'cfa' && data?.status === 'Submitted') {
      return isCFAPermittedToCreateOrder;
    }
    return false;
  }, [loggedInUser, data]);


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
      <main>
        <section className="header-section">
          <div className="header-content">
            <div className="title" style={theme.fontConfig.regular}>
              Order Details
            </div>
            <div
              className="sub-title"
              style={{
                ...theme.fontConfig.semiBold,
                color: theme.text.primary,
              }}
            >
              <div className="sub-title-item">
                <COMMS_SVGS.DateSkyBg />
                {moment(data?.createdDate).format('D MMM YYYY, hh:mm')}
              </div>
              <div className="sub-title-item">
                <COMMS_SVGS.ThreadOrangeBg />
                {data?.orderNumber && (
                  <div style={theme.fontConfig.semiBold}>
                    {`Order No: ${data?.orderNumber ?? '-'}`}
                  </div>
                )}
              </div>
              {data?.status && (
                <div className="tag" style={theme.fontConfig.bold}>
                  {data.status}
                </div>
              )}
            </div>
          </div>
          <COMMS_SVGS.CloseCross
            color={colors.gray.primary}
            onClick={onCloseActionDrawer}
            style={{ cursor: 'pointer' }}
          />
        </section>
        <section className="summary-section">
          {summaryData.map(({ header, value, color }, index) => (
            <div style={{ display: 'flex', flex: 1 }}>
              <div className="item">
                <div
                  style={{
                    ...theme.fontConfig.regular,
                    color: colors.gray.primary,
                    fontSize: 12,
                    lineHeight: '20px',
                  }}
                >
                  {header}
                </div>
                <div
                  style={{
                    ...theme.fontConfig.regular,
                    fontWeight: 600,
                    lineHeight: '20px',
                    color: color || theme.text.primary,
                  }}
                >
                  {value}
                </div>
              </div>
              {index !== summaryData.length - 1 && (
                <div
                  style={{
                    width: '2px',
                    backgroundColor: colors.gray.opacity20,
                  }}
                />
              )}
            </div>
          ))}
        </section>
        <ViewOrderTable
          columnConfig={columnConfig}
          data={data?.lines || []}
          setData={(val) => setData((prev) => ({ ...prev, lines: val }))}
          isEdit={isEdit}
          setIsEdit={setIsEdit}
          onSaveChanges={onSaveChanges}
          allowEdit={allowEdit}
        />
        {shouldApproveBeRendered && (
          <footer>
            <div>
              <span
                style={{
                  ...theme.fontConfig.semiBold,
                  color: theme.text.primary,
                  ...grandientText,
                }}
              >
                {data?.skuCount || 0}
              </span>
              <span
                style={{
                  ...theme.fontConfig.regular,
                  color: theme.text.primary,
                }}
              >
                {'  '}
                {`Product${Number(data?.skuCount || 0) > 1 ? 's' : ''}`}
              </span>
            </div>
            <div className="button-container">
              <button style={{ border: '1px solid #EA0500', color: '#EA0500' }}>
                <COMMS_SVGS.CloseCross />
                Reject
              </button>
              <button
                style={{ backgroundColor: '#4481B4', color: '#FFFFFF' }}
                onClick={handleApprove}
              >
                <COMMS_SVGS.DoneTick />
                Approve
              </button>
            </div>
          </footer>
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
    orderNumber: orderId?.toString(),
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
    } = line || {};
    return {
      skuCode: productVariant?.sku || '-',
      title:
        productVariant?.translations?.[0]?.name ||
        distributorProductName ||
        '-',
      moq: MOQ,
      price: Number(unitPrice),
      quantity,
      total: Number(linePriceWithTax),
      orderId,
      orderLineId,
      poFileLineId,
      newQty: quantity,
      productVariantId,
      deleted: false,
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
    orderNumber: polines?.[0]?.orderId?.toString(),
  };
};

const grandientText: React.CSSProperties = {
  fontSize: 28,
  backgroundClip: 'text',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  MozBackgroundClip: 'text',
  lineHeight: '0.8',
  background: 'linear-gradient(76deg, #cc3334, #8546db, #2b9ad9)',
  // display: 'inline-block',
  // @ts-ignore
  '-webkit-background-clip': 'text',
  '-webkit-text-fill-color': 'transparent',
};
