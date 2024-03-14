import { Drawer } from '@mui/material';
import {
  InvoiceLine,
  dispatch,
  getChatActionDrawer,
  getConfigByTableKey,
  getCurrentChannel,
  getWorkspaceId,
  updateChatActionDrawer,
  useAppSelector,
  useLazyGetInvoiceDetailsQuery,
} from '@zonofi/seller-rtk-store';
import {
  AllInclusiveTable,
  ChatActionType,
  SHARED_SVGS,
  TableSkeleton,
  ThemeContext,
  colors,
  getFormattedDate,
} from '@zonofi/shared';
import React, { useContext, useEffect } from 'react';
import { Avatar } from '../../../avatar';
import { COMMS_SVGS } from '@zonofi/communication-components';
import { CustomHeader } from '@zonofi/seller-design-system';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { isEmpty, isNull, isUndefined } from 'lodash';

export const ChatActionViewInvoiceDrawer: React.FC<any> = () => {
  const theme = useContext(ThemeContext).theme;
  const currentChannel = useAppSelector(getCurrentChannel);
  const [fetchInvoiceDetails, fetchInvoiceDetailsResponse] =
    useLazyGetInvoiceDetailsQuery();
  const { id, channelName, emojiId, customerId } = currentChannel || {};
  const workspaceId = useAppSelector(getWorkspaceId);
  const actionDrawer = useAppSelector(getChatActionDrawer);

  const onCloseActionDrawer = () => {
    dispatch(
      updateChatActionDrawer({
        open: false,
        type: ChatActionType.SEND_PRICES,
        suggestions: [],
        orderId: null,
        customerId: undefined,
        timetoken: '',
      })
    );
  };

  const columnConfig = useAppSelector(
    getConfigByTableKey('chatActionViewInvoice')
  );

  const columns = useReactTableCell(
    columnConfig,
    () => {},
    '',
    () => {},
    SHARED_SVGS.SortIcon,
    () => {}
  );

  const getRowCellDataMap = (data: InvoiceLine[]) => {
    return data.map((line) => {
      return {
        skuCode: (
          <div onClick={() => {}}>
            <span
              style={{
                color: theme.enableEdit ? theme.text.primary : theme.secondary,
                textDecorationLine: 'underline',
                textDecorationColor: theme.secondary,
                fontSize: 16,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {!isEmpty(line?.skuCode) ? line?.skuCode : line?.sku ?? '-'}
            </span>
          </div>
        ),
        productTitle: (
          <span
            style={{
              color: theme.text.primary,
              fontSize: 16,
              fontFamily: theme.fontConfig.regular.fontFamily,
            }}
          >
            {(line?.productTitle || line?.name) ?? '-'}
          </span>
        ),
        batchAndExpiryDate: (
          <div style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
            <span
              style={{
                color: theme.text.primary,
                fontSize: 16,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {line?.batchCode}
            </span>
            <span
              style={{
                color: theme.text.primary,
                fontSize: 16,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {!isNull(line?.expiryDate) && !isUndefined(line?.expiryDate)
                ? getFormattedDate(line?.expiryDate)
                : '-'}
            </span>
          </div>
        ),

        pts: line?.listPrice ?? '-',
        orderedQuantity: line?.orderedQuantity ?? '-',
        invoicedQuantity: line?.invoicedQuantity ?? '-',
        taxAmount: line?.taxApplied ?? '-',
        invoicedAmount: line?.lineTotalWithTax ?? '-',
      };
    });
  };

  const renderTable = () => {
    return fetchInvoiceDetailsResponse?.isError ? (
      <span style={{ ...theme.fontConfig.regular, padding: 14, flex: 1 }}>
        Something went wrong!
      </span>
    ) : (
      <>
        <div style={{ paddingRight: 10 }}>
          <CustomHeader left={[]} right={[]} />
        </div>
        {fetchInvoiceDetailsResponse?.isLoading ? (
          <TableSkeleton columnCount={5} />
        ) : (
          <AllInclusiveTable
            columns={columns}
            data={getRowCellDataMap(
              fetchInvoiceDetailsResponse?.data?.lines ?? []
            )}
          />
        )}
      </>
    );
  };

  useEffect(() => {
    if (actionDrawer?.invoiceId) {
      fetchInvoiceDetails({
        workspaceId: workspaceId,
        inviteId: actionDrawer?.invoiceId,
      });
    }
  }, []);

  useEffect(() => {
    if (fetchInvoiceDetailsResponse?.isSuccess) {
      console.log('fetchInvoiceDetailsResponse: ', fetchInvoiceDetailsResponse);
    }
  }, [fetchInvoiceDetailsResponse]);

  return (
    <Drawer
      open={actionDrawer?.open}
      onClose={onCloseActionDrawer}
      anchor="right"
      PaperProps={{
        sx: { width: '70%', overflowX: 'hidden', zIndex: 999999 },
      }}
      id="chat-drawer-root"
    >
      <div className="chat-drawer-main">
        <div className="header">
          <div className="title">
            <span className="heading" style={theme.fontConfig.regular}>
              Invoice Details
            </span>
            <span className="sub-heading" style={theme.fontConfig.semiBold}>
              <Avatar size="mini" title={channelName} id={id} emoji={emojiId} />
              {` ${channelName}`}
            </span>
          </div>
          <COMMS_SVGS.CloseCross
            color={colors.gray.primary}
            onClick={onCloseActionDrawer}
            style={{ cursor: 'pointer' }}
          />
        </div>
        <div className="divider" />
        <div className="contents">
          <div style={{ marginTop: 10 }} />
          <div className="list-container">{renderTable()}</div>
        </div>
      </div>
    </Drawer>
  );
};
