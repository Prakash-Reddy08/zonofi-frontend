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

export const ChatActionViewOrderDrawer: React.FC = () => {
  const { theme } = React.useContext(ThemeContext);

  const [isEdit, setIsEdit] = useState(false);
  const [sortDirection, setSortDirection] = useState('ASC');
  const [sortBy, setSortBy] = useState('');

  const actionDrawer = useAppSelector(getChatActionDrawer);
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const [fetch, response] = useGetTrackPODetailsMutation();
  const viewConfig = useAppSelector(getConfigByTableKey('chatActionViewOrder'));
  const editConfig = useAppSelector(
    getConfigByTableKey('chatActionViewOrderEdit')
  );

  const orderData = useMemo(
    () => (response?.isSuccess ? response?.data : undefined),
    [response]
  );

  const { open, orderId } = actionDrawer;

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
    if (_.isNaN(Number(orderId)))
      fetch({
        workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
        body: {
          includeInvoice: true,
          includeTax: true,
          pofileId: String(orderId),
        },
      });
  };

  useEffect(() => {
    getOrder();
  }, [orderId]);

  const summaryData = [
    { header: 'SKU Count', value: orderData?.skuCount || '' },
    {
      header: 'Total Order Value',
      value: getFormattedAmount(
        Number(orderData?.totalWithTax) + Number(orderData?.discount)
      ),
    },
    {
      header: 'Scheme Savings',
      value: `- ${getFormattedAmount(Number(orderData?.discount))}`,
      color: '#6BBE4E',
    },
    {
      header: 'Net Order Value',
      value: getFormattedAmount(Number(orderData?.totalWithTax)),
    },
    {
      header: 'Invoice Number',
      value: '-',
    },
    {
      header: 'Invoice Value',
      value: getFormattedAmount(Number(orderData?.invoiceSummary?.totalAmount)),
    },
  ];

  const columnConfig = isEdit ? editConfig : viewConfig;

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon,
    () => {}
  );

  const getRowCellDataMap = (data: POLines[]) => {
    return data.map((item) => ({
      skuCode: item?.productVariant?.sku || '',
      title: [item?.productVariant?.translations?.[0], item?.promotionId],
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
      <div className="section">
        <div className="header-content">
          <div className="title" style={theme.fontConfig.regular}>
            Order Details
          </div>
          <div
            className="sub-title"
            style={{ ...theme.fontConfig.regular, color: theme.text.primary }}
          >
            {`Created on ${moment(orderData?.uploadedDate).format(
              'D MMM YYYY, hh:mm A'
            )}`}
          </div>
        </div>
        <COMMS_SVGS.CloseCross
          color={colors.gray.primary}
          onClick={onCloseActionDrawer}
        />
      </div>
      <div className="section">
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
      </div>
      {/* <AllInclusiveTable
        columns={columns}
        data={getRowCellDataMap(orderData?.lines || [])}
      /> */}
    </Drawer>
  );
};
