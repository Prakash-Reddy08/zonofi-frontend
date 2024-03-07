import { Drawer } from '@mui/material';
import {
  dispatch,
  getChatActionDrawer,
  getConfigByTableKey,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  updateChatActionDrawer,
  useAppSelector,
  useGetOrderDetailsMutation,
  useGetTrackPODetailsMutation,
  useUpdatePOStatusMutation,
} from '@zonofi/seller-rtk-store';
import {
  ChatActionType,
  ThemeContext,
  getFormattedAmount,
  colors,
} from '@zonofi/shared';
import React, { useEffect, useState } from 'react';
import './view-order.scss';
import _ from 'lodash';
import { COMMS_SVGS } from '@zonofi/communication-components';
import moment from 'moment';
import { OrderDataLine, ViewOrderTable } from './view-order-table';

interface OrderData {
  skuCount: string;
  discount: number;
  totalWithTax: number;
  invoiceNumber: string;
  invoiceValue: number;
  createdDate: string;
  lines: OrderDataLine[];
}

export const ChatActionViewOrderDrawer: React.FC = () => {
  const { theme } = React.useContext(ThemeContext);

  const [isEdit, setIsEdit] = useState(false);
  const [sort, setSort] = useState<{ by: string; dir: string }>({
    by: '',
    dir: 'ASC',
  });
  const [data, setData] = useState<OrderData>();

  const actionDrawer = useAppSelector(getChatActionDrawer);
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const [fetchOrder, orderResponse] = useGetOrderDetailsMutation();
  const [fetchPoFile, poFileResponse] = useGetTrackPODetailsMutation();
  const [approveOrder, approveOrderResponse] = useUpdatePOStatusMutation();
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

  const getOrder = () => {
    if (_.isNaN(Number(orderId))) {
      fetchPoFile({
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

  useEffect(() => {
    if (open) getOrder();
  }, [orderId, open]);

  useEffect(() => {
    if (orderResponse?.isSuccess && orderResponse?.data) {
      const orderData = orderResponse?.data;
      const {
        skucount,
        discount,
        totalWithTax,
        invoiceSummary,
        createdAt,
        lines,
        id: orderId,
      } = orderData || {};
      const orderlines = lines?.map((line) => {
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
        };
      });
      setData({
        skuCount: skucount.toString(),
        discount: Number(discount),
        totalWithTax: Number(totalWithTax),
        invoiceNumber: '-',
        invoiceValue: Number(invoiceSummary?.totalAmount),
        createdDate: createdAt,
        lines: orderlines,
      });
    } else if (poFileResponse?.isSuccess && poFileResponse?.data) {
      const poData = poFileResponse?.data;
      const {
        skuCount,
        discount,
        totalWithTax,
        invoiceSummary,
        uploadedDate,
        lines,
      } = poData || {};
      const polines = lines?.map((line) => {
        const {
          productVariant,
          MOQ,
          unitPrice,
          quantity,
          linePriceWithTax,
          orderId,
          orderLineId,
          poFileLineId,
        } = line || {};
        return {
          skuCode: productVariant?.sku || '-',
          title: productVariant?.translations?.[0]?.name || '-',
          moq: MOQ,
          price: Number(unitPrice),
          quantity,
          total: Number(linePriceWithTax),
          orderId,
          orderLineId,
          poFileLineId,
        };
      });
      setData({
        skuCount: skuCount,
        discount: Number(discount),
        totalWithTax: Number(totalWithTax),
        invoiceNumber: '-',
        invoiceValue: Number(invoiceSummary?.totalAmount),
        createdDate: uploadedDate,
        lines: polines,
      });
    }
  }, [orderResponse, poFileResponse]);

  const summaryData = [
    { header: 'SKU Count', value: data?.skuCount || '' },
    {
      header: 'Total Order Value',
      value: getFormattedAmount(data?.totalWithTax + data?.discount),
    },
    {
      header: 'Scheme Savings',
      value: `- ${getFormattedAmount(data?.discount)}`,
      color: '#6BBE4E',
    },
    {
      header: 'Net Order Value',
      value: getFormattedAmount(data?.totalWithTax),
    },
    {
      header: 'Invoice Number',
      value: data?.invoiceNumber,
    },
    {
      header: 'Invoice Value',
      value: getFormattedAmount(data?.invoiceValue),
    },
  ];

  const columnConfig = isEdit ? editConfig : viewConfig;

  const handleApprove = () => {
    approveOrder({
      sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
      customerId: customerId,
      poFileId: String(orderId),
      status: 'Approved',
    });
  };

  useEffect(() => {
    if (approveOrderResponse.isSuccess) {
      getOrder();
    }
  }, [approveOrderResponse]);

  return (
    <Drawer
      open={open}
      onClose={onCloseActionDrawer}
      anchor="right"
      PaperProps={{
        sx: { width: '70%', overflowX: 'hidden', zIndex: 999999 },
      }}
      id="chat-drawer-root"
    >
      <section>
        <div className="header-content">
          <div className="title" style={theme.fontConfig.regular}>
            Order Details
          </div>
          <div
            className="sub-title"
            style={{ ...theme.fontConfig.regular, color: theme.text.primary }}
          >
            {`Created on ${moment(data?.createdDate).format(
              'D MMM YYYY, hh:mm A'
            )}`}
          </div>
        </div>
        <COMMS_SVGS.CloseCross
          color={colors.gray.primary}
          onClick={onCloseActionDrawer}
          style={{ cursor: 'pointer' }}
        />
      </section>
      <section>
        {summaryData.map(({ header, value, color }) => (
          <div className="item">
            <div
              style={{
                ...theme.fontConfig.regular,
                color: colors.gray.primary,
              }}
            >
              {header}
            </div>
            <div
              style={{
                ...theme.fontConfig.regular,
                color: color || theme.text.primary,
              }}
            >
              {value}
            </div>
          </div>
        ))}
      </section>
      <ViewOrderTable
        columnConfig={viewConfig}
        setSortBy={(val) => setSort((prev) => ({ ...prev, by: val }))}
        setSortDirection={(val) => setSort((prev) => ({ ...prev, dir: val }))}
        sortDirection={sort.dir}
        data={data?.lines || []}
        setData={(val) => setData((prev) => ({ ...prev, lines: val }))}
        isEdit={isEdit}
        setIsEdit={setIsEdit}
      />
      <footer>
        <div
          style={{ ...theme.fontConfig.semiBold, color: theme.text.primary }}
        >
          {`${data?.skuCount} Products`}
        </div>
        <div className="button-container">
          <button style={{ border: '1px solid #EA0500', color: '#EA0500' }}>
            <COMMS_SVGS.CloseCross />
            Reject
          </button>
          <button
            style={{ backgroundColor: '#4481B4', color: '#FFFFFF' }}
            // onClick={handleApprove}
          >
            <COMMS_SVGS.DoneTick />
            Approve
          </button>
        </div>
      </footer>
    </Drawer>
  );
};
