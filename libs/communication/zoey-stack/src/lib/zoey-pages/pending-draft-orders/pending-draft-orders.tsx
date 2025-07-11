import React, { useContext, useEffect, useState } from 'react';
import { ZoeyPageContainer, ZoeyPageCustomHeader } from '../../zoey-components';
import {
  dispatch,
  getWorkspaceId,
  getZoeyOrderStatus,
  updateZoeyOrderStatus,
  updateZoeyScreen,
  useAppSelector,
  getConfigByTableKey,
  useListOrdersMutation,
  PoFile,
  updateChatActionDrawer,
  closeZoeyDrawer,
  OrderStatusEnum,
  OrderData,
  ListOrderRequest,
} from '@zonofi/seller-rtk-store';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import {
  AllInclusiveTable,
  LoadingSpinner,
  SHARED_SVGS,
  TableSkeleton,
  ThemeContext,
} from '@zonofi/shared';
import { useReactTableCell } from '@zonofi/seller-utilities';
import moment from 'moment';
import './pending-draft-orders.scss';
import { ChatActionType, getFormattedAmount } from '@zonofi/common';
import { ChatActionViewOrderDrawer } from '@zonofi/communication-chats-stack';

export const PendingDraftOrders: React.FC<any> = () => {
  const theme = useContext(ThemeContext).theme;

  const status = useAppSelector(getZoeyOrderStatus);
  const workspaceId = useAppSelector(getWorkspaceId);
  const columnConfig = useAppSelector(getConfigByTableKey('zoeyPOList'));

  console.log(columnConfig, 'DRAFT ORDER COLUMN CONFIG');

  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [poOrderList, setPoOrderList] = useState<OrderData[]>([]);

  const [fetch, response] = useListOrdersMutation();

  const { invoiceNo, invoiceValue, ...rest } = columnConfig || {};
  const [openOrderDetails, setOpenOrderDetails] = useState(false);
  const [acceptedOrderIds, setAcceptedOrderIds] = useState<string[]>([]);
  const [selectedEntityId, setSelectedEntityId] = useState<string | number>(0);
  const columns = useReactTableCell(columnConfig);
  console.log(columns, 'DRAFT COLUMNS DATA');

  const getStatus = (status: string) => {
    switch (status?.toUpperCase()) {
      case 'SUBMITTEDBYCUSTOMER':
        return 'SUBMITTED';
      case 'APPROVED':
        return 'APPROVED BY CFA';
      default:
        return status;
    }
  };

  const getDraftOrders = () => {
    const commonOptions: ListOrderRequest = {
      params: {
        customerWorkspaceId: '',
        workspaceId: workspaceId,
      },
      body: {
        workspaceId: workspaceId,
        customerId: '',
        pageNo,
        pageSize,
        sortBy: 'orderPlacedAt',
        sortDirection: 'DESC',
        includeSummary: true,
        includeInvoice: true,
        includeCustomer: true,
        includeStatus: true,
        includeCFA: true,
        includeDivision: true,
        searchKeyword: '',
        startDate: moment()
          .subtract(7, 'days')
          .startOf('day')
          .format()
          .toString(),
        endDate: moment().format().toString(),
        filterModel: {
          status: [OrderStatusEnum.ADDING_ITEMS],
        },
        skip: pageNo,
      },
      dispatchFilters: false,
    };

    return fetch(commonOptions);
  };

  const getRowCellDataMap = (data: OrderData[]) => {
    return data?.map((item) => {
      return {
        poNo: item?.poFile?.poNumber || '-',
        orderDate: moment(item?.documentDate || item?.createdAt).format(
          'DD/MM/YYYY'
        ),
        skuCount: item?.skucount || 0,
        customerName: {
          companyName: item?.customer?.customerName || '',
          profilePic: '',
          status: '',
          isHyperLink: false,
          onClick: () => {},
          textOverflowLimit: 25,
        },
        orderedValue: getFormattedAmount(
          Number(item.subTotalWithTaxAmount || 0)
        ),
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
                setSelectedEntityId(item?.id);

                dispatch(
                  updateChatActionDrawer({
                    open: true,
                    type: null,
                    entityId: item?.id?.toString(),
                    customerId: item?.customerId,
                  })
                );
                setOpenOrderDetails(true);
              }}
            >
              View
              {acceptedOrderIds.includes(item?.id?.toString() || '') && (
                <div
                  style={{
                    ...theme.fontConfig.semiBold,
                    fontSize: 14,
                    color: '#2ABB7F',
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  Accepted{' '}
                  <img
                    style={{
                      ...theme.fontConfig.semiBold,
                      fontSize: 14,
                      color: '#2ABB7F',
                    }}
                    src={SHARED_SVGS.CheckBoxGreenSVG}
                  />
                </div>
              )}
            </span>
            {status === OrderStatusEnum.APPROVED && (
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
                      customerId: item?.customerId,
                      entityId: item?.id?.toString(),
                    })
                  );
                }}
              >
                Upload Invoice
              </span>
            )}
          </span>
        ),
      };
    });
  };

  useEffect(() => {
    if (status) {
      getDraftOrders();
    }
  }, [status, pageNo, pageSize]);

  useEffect(() => {
    if (response?.isSuccess && response?.data) {
      setPoOrderList((prevState) => {
        const orderData = response.data?.order || [];
        return [...prevState, ...orderData];
      });
    }
  }, [response]);

  const renderOrderDetails = () => (
    <ChatActionViewOrderDrawer
      hideCloseIcon={true}
      onOrderAccept={(id) => {
        setAcceptedOrderIds([...acceptedOrderIds, id]);
        setOpenOrderDetails(false);
      }}
      onCloseOrderDetailsWindow={() => setOpenOrderDetails(false)}
      isZoAIScreen={true}
      isWindowComponent={true}
    />
  );

  return (
    <ZoeyPageContainer>
      <div className="zoey-pending-draft-order">
        <div className="zoey-pending-draft-order-header">
          <div
            className="zoey-pending-draft-order-header-action"
            onClick={() => {
              dispatch(updateZoeyScreen('chat'));
              dispatch(updateZoeyOrderStatus(undefined));
            }}
          >
            <COMMS_SVGS.RightArrow className="arrow" />
            <span
              style={theme.fontConfig.semiBold}
              className="comms-font-size-regular"
            >
              Back
            </span>
          </div>
        </div>
        {openOrderDetails ? (
          renderOrderDetails()
        ) : (
          <>
            <ZoeyPageCustomHeader heading={'Draft Orders'} subheading="" />
            {response?.isLoading && pageNo === 1 ? (
              <div style={{ display: 'flex', overflow: 'hidden', flex: 1 }}>
                <TableSkeleton columnCount={3} />
              </div>
            ) : poOrderList?.length === 0 ? (
              <div className="zoey-empty-page">
                <span style={theme.fontConfig.regular}>
                  No Draft Orders Found
                </span>
              </div>
            ) : (
              <AllInclusiveTable
                columns={columns}
                data={getRowCellDataMap(poOrderList || [])}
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
            {!response?.isLoading &&
            poOrderList?.length !== 0 &&
            response?.data?.totalRecords !== poOrderList?.length ? (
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
};
