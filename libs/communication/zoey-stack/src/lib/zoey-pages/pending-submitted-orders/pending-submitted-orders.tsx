import React, { useContext, useEffect, useState } from 'react';
import './pending-submitted-orders.scss';
import { ZoeyPageContainer, ZoeyPageCustomHeader } from '../../zoey-components';
import {
  dispatch,
  getWorkspaceId,
  getZoeyOrderStatus,
  updateZoeyOrderStatus,
  updateZoeyScreen,
  useAppSelector,
  useListOrdersMutation,
  getConfigByTableKey,
  OrderData,
  updateChatActionDrawer,
  getChatActionDrawer,
  closeZoeyDrawer,
} from '@zonofi/seller-rtk-store';
import { COMMS_SVGS } from '@zonofi/communication-components';
import {
  AllInclusiveTable,
  ChatActionType,
  LoadingSpinner,
  OrderImportSourceEnum,
  OrderStatusEnum,
  OrderStatusTags,
  TableSkeleton,
  ThemeContext,
  getFormattedAmount,
  getOrderStatusText,
} from '@zonofi/shared';
import { useReactTableCell } from '@zonofi/seller-utilities';
import moment from 'moment';
import _ from 'lodash';
import {
  ChatActionCreateInvoiceDrawer,
  ChatActionViewOrderDrawer,
} from '@zonofi/communication-chats-stack';

export const PendingSubmittedOrders: React.FC = () => {
  const theme = useContext(ThemeContext).theme;

  const status = useAppSelector(getZoeyOrderStatus);
  const workspaceId = useAppSelector(getWorkspaceId);
  const columnConfig = useAppSelector(getConfigByTableKey('zoeyOrderList'));

  const [pageNo, setPageNo] = useState(1);
  const [orderList, setOrderList] = useState<OrderData[]>([]);

  const [fetch, response] = useListOrdersMutation();

  const { invoiceNo, invoiceValue, ...rest } = columnConfig || {};

  const columns = useReactTableCell(
    status !== OrderStatusEnum.BILLED ? rest : columnConfig
  );

  const [selectedEntityId, setSelectedEntityId] = useState<string | number>(0);
  const [openOrderDetails, setOpenOrderDetails] = useState(false);

  const actionDrawer = useAppSelector(getChatActionDrawer);
  const { open, entityId: orderId, customerId } = actionDrawer;

  // React.useEffect(() => {
  //   setOpenOrderDetails(true);
  // }, [open]);

  const getRowCellDataMap = (data: OrderData[]) => {
    return data?.map((order) => {
      return {
        orderNo: (
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {' '}
            <div
              style={{
                ...theme.fontConfig.regular,
                fontSize: 14,
                color: 'black',
              }}
            >
              {' '}
              {order?.orderMetaData?.refOrderNumber || '-'}
            </div>{' '}
            <div
              style={{
                ...theme.fontConfig.regular,
                fontSize: 12,
                color: '#808285',
              }}
            >
              {moment(order.documentDate).format('Do MMM, YYYY')}
            </div>
          </div>
        ),
        coNumber: order?.erpOrderNumber ?? '-',

        orderDate: moment(order.documentDate).format('DD/MM/YYYY'),
        skuCount: order?.skucount,
        customerName: {
          companyName: order?.customerName,
          profilePic: '',
          status: '',
          onClick: () => {},
          textOverflowLimit: 100,
        },
        status: <OrderStatusTags orderStatus={order?.status} inList={true} />,
        netOrderValue: getFormattedAmount(Number(order?.totalWithTax)),
        invoiceNo: order?.invoice?.invoiceLines?.[0]?.invoiceNumber ?? '-',
        invoiceValue: getFormattedAmount(Number(order?.invoice?.totalAmount)),
        action: (
          <span
            style={{
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <span
              style={{
                ...theme.fontConfig.semiBoldRegFW,
                fontSize: 14,
                color: '#0067FF',
                cursor: 'pointer',
              }}
              onClick={() => {
                if (
                  order?.poFile?.importSource !== OrderImportSourceEnum.MANUAL
                ) {
                  setSelectedEntityId(order?.poFile?.id);
                } else {
                  setSelectedEntityId(order?.id);
                }

                dispatch(
                  updateChatActionDrawer({
                    open: true,
                    type: ChatActionType.VIEW_ORDER,
                    entityId: order?.poFile?.id || order?.id.toString(),
                    customerId: order?.customerId,
                  })
                );
                setOpenOrderDetails(true);
              }}
            >
              View
            </span>
            <span
              style={{
                ...theme.fontConfig.semiBoldRegFW,
                fontSize: 14,
                color: '#0067FF',
                cursor: 'pointer',
              }}
              onClick={(e) => {
                dispatch(closeZoeyDrawer());
                dispatch(
                  updateChatActionDrawer({
                    open: true,
                    type: ChatActionType.CREATE_INVOICE,
                    isRedirectFromZoAI: true,
                    customerId: order?.customerId,
                    entityId: order?.id.toString() || order?.poFile?.id,
                  })
                );
              }}
            >
              Upload Invoice
            </span>
            {/* <ChatActionCreateInvoiceDrawer /> */}
          </span>
        ),
      };
    });
  };

  useEffect(() => {
    if (status) {
      fetch({
        params: { workspaceId },
        body: {
          workspaceId,
          customerId: '',
          sortBy: 'orderDate',
          sortDirection: 'DESC',
          filterModel: {
            status: [
              status,
              OrderStatusEnum.ADDING_ITEMS,
              OrderStatusEnum.DRAFT,
            ],
          },
          includeCFA: true,
          includeCustomer: true,
          includeDivision: true,
          includeInvoice: true,
          includeProductInfo: true,
          includeStatus: true,
          includeSummary: true,
          skip: pageNo,
          pageNo: pageNo,
          pageSize: 20,
          startDate: moment()
            .subtract(7, 'days')
            .startOf('day')
            .format()
            .toString(),
          endDate: moment().format().toString(),
          searchKeyword: '',
        },
      });
    }
  }, [status, pageNo]);

  useEffect(() => {
    if (response?.isSuccess && response?.data) {
      setOrderList((prevState) => {
        return [...prevState, ...response?.data?.order];
      });
    }
  }, [response]);

  const renderOrderDetails = () => (
    <ChatActionViewOrderDrawer
      hideCloseIcon={true}
      isZoAIScreen={true}
      isWindowComponent={true}
    />
  );

  return (
    <ZoeyPageContainer>
      <div className="zoey-pending-submitted-order">
        <div className="zoey-pending-submitted-order-header">
          <div
            className="zoey-pending-submitted-order-header-action"
            onClick={() => {
              if (!openOrderDetails) {
                dispatch(updateZoeyScreen('chat'));
                dispatch(updateZoeyOrderStatus(undefined));
              } else {
                setOpenOrderDetails(false);
              }
            }}
          >
            <COMMS_SVGS.RightArrow className="arrow" />
            <span
              style={theme.fontConfig.semiBold}
              className="comms-font-size-regular"
            >
              Back /{' '}
              <span style={{ textDecoration: 'underline' }}> ZöAI Chat</span>
            </span>
          </div>
        </div>
        {openOrderDetails ? (
          renderOrderDetails()
        ) : (
          <>
            <ZoeyPageCustomHeader
              heading={'10 Orders Pending Confirmation'}
              subheading="Review and take actions on the below orders"
            />
            {response?.isLoading && pageNo === 1 ? (
              <div style={{ display: 'flex', overflow: 'hidden', flex: 1 }}>
                <TableSkeleton columnCount={3} />
              </div>
            ) : orderList?.length === 0 ? (
              <div className="zoey-empty-page">
                <span style={theme.fontConfig.regular}>No Orders Found</span>
              </div>
            ) : (
              <AllInclusiveTable
                columns={columns}
                data={getRowCellDataMap(orderList || [])}
                overrideCellWidth={true}
                // onScrollList={(event: any) => {
                //   const { scrollTop, clientHeight, scrollHeight } =
                //     event.currentTarget;
                //   console.log(scrollHeight - scrollTop === clientHeight);
                //   if (
                //     scrollHeight - scrollTop === clientHeight &&
                //     response?.data?.totalRecords &&
                //     orderList?.length < response?.data?.totalRecords &&
                //     !response?.isLoading
                //   ) {
                //     console.log('Reached bottom');
                //     setPageNo((prevState) => prevState + 1);
                //   }
                // }}
              />
            )}
            {response?.isLoading && pageNo !== 1 ? (
              <div className="zoey-empty-page">
                <LoadingSpinner
                  size={'small'}
                  containerStyle={{ marginTop: 5 }}
                />
              </div>
            ) : null}
            {!response?.isLoading && orderList?.length !== 0 ? (
              <div className="zoey-empty-page">
                <span
                  onClick={() => setPageNo((prevState) => prevState + 1)}
                  style={theme.fontConfig.regular}
                  className="zoey-page-load-more comms-font-size-small"
                >
                  Load More
                </span>
              </div>
            ) : null}
          </>
        )}
      </div>
    </ZoeyPageContainer>
  );
};;;;;;;;;
