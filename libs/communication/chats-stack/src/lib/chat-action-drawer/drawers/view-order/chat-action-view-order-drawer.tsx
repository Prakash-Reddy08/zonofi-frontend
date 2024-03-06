import { Drawer } from '@mui/material';
import {
  POLines,
  dispatch,
  getChatActionDrawer,
  getConfigByTableKey,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  updateChatActionDrawer,
  useAppSelector,
  useGetOrderDetailsMutation,
  useGetTrackPODetailsMutation,
} from '@zonofi/seller-rtk-store';
import {
  ChatActionType,
  ThemeContext,
  getFormattedAmount,
  colors,
  SHARED_SVGS,
  AllInclusiveTable,
} from '@zonofi/shared';
import React, { useEffect, useMemo, useState } from 'react';
import './view-order.scss';
import _ from 'lodash';
import { COMMS_SVGS } from '@zonofi/communication-components';
import moment from 'moment';
import { useReactTableCell } from '@zonofi/seller-utilities';
import Icon from 'react-native-easy-icon';

export const ChatActionViewOrderDrawer: React.FC = () => {
  const { theme } = React.useContext(ThemeContext);

  const [isEdit, setIsEdit] = useState(false);
  const [sortDirection, setSortDirection] = useState('ASC');
  const [sortBy, setSortBy] = useState('');

  const actionDrawer = useAppSelector(getChatActionDrawer);
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const [fetchOrder, orderResponse] = useGetOrderDetailsMutation();
  const [fetchPoFile, poFileResponse] = useGetTrackPODetailsMutation();
  const viewConfig = useAppSelector(getConfigByTableKey('chatActionViewOrder'));
  const editConfig = useAppSelector(
    getConfigByTableKey('chatActionViewOrderEdit')
  );
  const [searchKey, setSearchKey] = useState<string>('');

  const poData = useMemo(
    () => (poFileResponse?.isSuccess ? poFileResponse?.data : undefined),
    [poFileResponse]
  );

  const orderData = useMemo(
    () => (orderResponse?.isSuccess ? orderResponse?.data : undefined),
    [orderResponse]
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
    getOrder();
  }, [orderId]);

  const viewActionContent = [
    {
      icon: (
        <Icon
          name="edit-2"
          type="feather"
          color={theme.text.tertiary}
          size={24}
          onPress={() => {
            setIsEdit(true);
          }}
        />
      ),
    },
    {
      icon: (
        <Icon
          name="image"
          type="feather"
          color={theme.text.tertiary}
          size={24}
          onPress={() => {}}
        />
      ),
    },
    {
      icon: (
        <Icon
          name="external-link"
          type="feather"
          color={theme.text.tertiary}
          size={24}
          onPress={() => {}}
        />
      ),
    },
  ];

  const viewActions = () => (
    <div className="action-section">
      {viewActionContent.map(({ icon }) => icon)}
    </div>
  );

  const editActions = () => (
    <div className="action-section">
      <button
        style={{
          ...theme.fontConfig.regular,
          border: `1px solid ${theme.secondary}`,
          backgroundColor: theme.primary,
          color: theme.secondary,
        }}
        onClick={() => {
          setIsEdit(false);
        }}
      >
        Cancel
      </button>
      <button
        style={{
          ...theme.fontConfig.regular,
          color: '#F2F2F2',
          background: theme.secondary,
          border: 'none',
        }}
        onClick={() => {
          setIsEdit(false);
        }}
      >
        Save Changes{' '}
      </button>
    </div>
  );
  
  const data = useMemo(() => {
    if (orderData) {
      const { skucount, discount, totalWithTax, invoiceSummary } =
        orderData || {};
      return {
        skuCount: skucount.toString(),
        discount: Number(discount),
        totalWithTax: Number(totalWithTax),
        invoiceNumber: '-',
        invoiceValue: Number(invoiceSummary?.totalAmount),
      };
    } else {
      const { skuCount, discount, totalWithTax, invoiceSummary } = poData || {};
      return {
        skuCount: skuCount,
        discount: Number(discount),
        totalWithTax: Number(totalWithTax),
        invoiceNumber: '-',
        invoiceValue: Number(invoiceSummary?.totalAmount),
      };
    }
  }, [orderData, poData]);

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
      value: data.invoiceNumber,
    },
    {
      header: 'Invoice Value',
      value: getFormattedAmount(data?.invoiceValue),
    },
  ];

  const columnConfig = viewConfig;

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon
  );

  const getRowCellViewPoDataMap = (data: POLines[]) => {
    return data.map((item) => ({
      skuCode: item?.productVariant?.sku || '-',
      title: item?.productVariant?.translations?.[0]?.name || '-',
      moq: item?.MOQ,
      quantity: item?.quantity,
      total: getFormattedAmount(Number(item?.totalWithTax)),
    }));
  };

  const getRowCellEditPoDataMap = (data: POLines[]) => {
    return data.map((item) => ({
      skuCode: item?.productVariant?.sku || '-',
      title: item?.productVariant?.translations?.[0]?.name || '-',
      moq: item?.MOQ,
      quantity: item?.quantity,
      total: getFormattedAmount(Number(item?.totalWithTax)),
    }));
  };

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
            {`Created on ${moment(poData?.uploadedDate).format(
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
      <section>
        <div className="search_bar">
          <COMMS_SVGS.Search className="icon" />
          <input
            value={searchKey}
            onChange={(e) => setSearchKey(e?.target?.value)}
            placeholder={'Search SKU, Product Name'}
            style={theme.fontConfig.regular}
          />
        </div>
        {isEdit ? editActions() : viewActions()}
      </section>
      <AllInclusiveTable
        columns={columns}
        data={getRowCellViewPoDataMap(poData?.lines || [])}
      />
      <footer>
        <div
          style={{ ...theme.fontConfig.semiBold, color: theme.text.primary }}
        >
          {`${poData?.skuCount} Products`}
        </div>
        <div className="button-container">
          <button style={{ border: '1px solid #EA0500', color: '#EA0500' }}>
            <COMMS_SVGS.CloseCross />
            Reject
          </button>
          <button style={{ backgroundColor: '#4481B4', color: '#FFFFFF' }}>
            <COMMS_SVGS.DoneTick />
            Approve
          </button>
        </div>
      </footer>
    </Drawer>
  );
};
