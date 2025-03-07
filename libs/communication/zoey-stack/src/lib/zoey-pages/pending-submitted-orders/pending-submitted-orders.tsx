import React, { useContext, useEffect, useState } from 'react';
import './pending-submitted-orders.scss';
import uuid from 'react-native-uuid';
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
  closeZoeyDrawer,
  useLogZoAIActionsMutation,
  getUserData,
  getZoeyChannel,
  getChatActionDrawer,
  OrderStatusEnum,
  OrderImportSourceEnum,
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
import { ChatActionViewOrderDrawer } from '@zonofi/communication-chats-stack';
import {
  ChatActionType,
  getFormattedAmount,
  MessagePayload,
  MessageType,
} from '@zonofi/common';
import { OrderStatusTags } from '@zonofi/seller-design-system';

export const PendingSubmittedOrders: React.FC = () => {
  const theme = useContext(ThemeContext).theme;

  const status = useAppSelector(getZoeyOrderStatus);
  const workspaceId = useAppSelector(getWorkspaceId);
  const columnConfig = useAppSelector(getConfigByTableKey('zoeyOrderList'));

  const [pageNo, setPageNo] = useState(1);
  const [orderList, setOrderList] = useState<OrderData[]>([]);
  const [selectedOrders, setSelectedOrders] = useState<OrderData[]>([]);

  const [fetch, response] = useListOrdersMutation();

  const submittedOrdersConfig = {
    ...columnConfig,
    orderNo: {
      name: 'Order No. & Date',
    },
  };

  const columns = useReactTableCell(
    // @ts-ignore
    // status === OrderStatusEnum.APPROVED ? columnConfig : submittedOrdersConfig,
    submittedOrdersConfig,
    () => {},
    '',
    () => {},
    '',
    () => {},
    {
      checkboxIcon: '',
      handleCheckboxClick: () => {},
    }
  );

  const [openOrderDetails, setOpenOrderDetails] = useState(false);
  const [acceptedOrderIds, setAcceptedOrderIds] = useState<string[]>([]);
  const [logZoAIAction, logZoAIActionResponse] = useLogZoAIActionsMutation();
  const userDetails = useAppSelector(getUserData);
  const zoeyChannel = useAppSelector(getZoeyChannel);

  const onClickCheckbox = (item: OrderData) => {
    const selected = selectedOrders.map((x) => x?.id);
    if (selected.includes(item?.id)) {
      const temp = selectedOrders.filter((x) => x?.id !== item?.id);
      setSelectedOrders(temp);
    } else {
      setSelectedOrders([...selectedOrders, item]);
    }
  };
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const { open, entityId: orderId, customerId } = actionDrawer;

  React.useEffect(() => {
    // const payload: LogZoAIActionsRequest = {
    //   userId: userDetails?.id,
    //   body: {
    //     action: 'start',
    //     entityName: 'order',
    //     entityIds: [],
    //   },
    // };
    // logZoAIAction(payload);
    // const payload2: LogZoAIActionsRequest = {
    //   userId: userDetails?.id,
    //   body: {
    //     action: 'end',
    //     entityName: 'order',
    //     entityIds: [],
    //   },
    // };
    // return () => {
    //   logZoAIAction(payload2);
    // };
    return () => {
      const messageId = uuid.v4() as string;

      const textMessage = `${acceptedOrderIds.length} Orders have been accepted`;
      const message: MessagePayload = {
        cId: zoeyChannel,
        sId: userDetails?.id,
        type: MessageType.TEXT,
        cAt: moment().valueOf(),
        user: {
          lName: userDetails?.lastName,
          fName: userDetails?.firstName,
          mbl: userDetails?.mobile,
          //@ts-ignore
          email: userDetails?.email,
          id: userDetails?.id,
        },
        _id: messageId,
        chnType: '',
        _v: 2,
        text: textMessage,
      };
      // publishMessage(zoeyChannel, message, userDetails?.id);
    };
  }, []);

  const getRowCellDataMap = (data: OrderData[]) => {
    return data?.map((order) => {
      const isSelected = selectedOrders?.map((x) => x.id).includes(order?.id);
      return {
        orderNo: (
          // status === OrderStatusEnum.APPROVED ? (
          //   {
          //     title: (
          //       <div style={{ display: 'flex', flexDirection: 'column' }}>
          //         <div
          //           style={{
          //             ...theme.fontConfig.regular,
          //             fontSize: 14,
          //             color: 'black',
          //           }}
          //         >
          //           {order?.orderMetaData?.refOrderNumber || '-'}
          //         </div>
          //         <div
          //           style={{
          //             ...theme.fontConfig.regular,
          //             fontSize: 12,
          //             color: '#808285',
          //           }}
          //         >
          //           {moment(order.documentDate).format('Do MMM, YYYY')}
          //         </div>
          //       </div>
          //     ),
          //     image: (
          //       <span
          //         onClick={() => onClickCheckbox(order)}
          //         style={{
          //           paddingRight: 20,
          //           paddingLeft: 5,
          //           cursor: 'pointer',
          //         }}
          //       >
          //         {isSelected ? (
          //           <COMMS_SVGS.CheckboxChecked
          //             style={{ color: theme.secondary }}
          //           />
          //         ) : (
          //           <COMMS_SVGS.CheckboxUnchecked />
          //         )}
          //       </span>
          //     ),
          //   }
          // ) : (
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div
              style={{
                ...theme.fontConfig.regular,
                fontSize: 14,
                color: 'black',
              }}
            >
              {order?.orderMetaData?.refOrderNumber || '-'}
            </div>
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
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <span
              className="zoey-pending-orders-list-option"
              style={{
                ...theme.fontConfig.semiBoldRegFW,
              }}
              onClick={() => {
                dispatch(
                  updateChatActionDrawer({
                    open: true,
                    type: null,
                    entityId:
                      order?.poFile?.importSource ===
                      OrderImportSourceEnum.MANUAL
                        ? String(order?.id)
                        : order?.poFile?.id || order?.poFile?.poNumber,
                    customerId: order?.customerId,
                  })
                );
                setOpenOrderDetails(true);
              }}
            >
              View
              {(acceptedOrderIds.includes(order?.id.toString()) ||
                acceptedOrderIds.includes(order?.poFile.id)) && (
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
                className="zoey-pending-orders-list-option"
                style={{
                  ...theme.fontConfig.semiBoldRegFW,
                }}
                onClick={(e) => {
                  dispatch(closeZoeyDrawer());
                  dispatch(updateZoeyScreen('chat'));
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
            )}
            {/* <ChatActionCreateInvoiceDrawer /> */}
          </div>
        ),
      };
    });
  };

  useEffect(() => {
    if (status) {
      const extraStatuses = [];
      console.log('WTF IS MY STATUS', status);
      if (
        [
          OrderStatusEnum.SUBMITTED,
          OrderStatusEnum.SUBMITTED_BY_CUSTOMER,
        ].includes(status)
      ) {
        extraStatuses.push(OrderStatusEnum.ADDING_ITEMS);
        extraStatuses.push(OrderStatusEnum.DRAFT);
      }
      fetch({
        params: { workspaceId },
        body: {
          workspaceId,
          customerId: '',
          sortBy: 'orderDate',
          sortDirection: 'DESC',
          filterModel: {
            status: [status, ...extraStatuses],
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

  useEffect(() => {
    // const payload: LogZoAIActionsRequest = {
    //   userId: userDetails?.id,
    //   body: {
    //     action: 'start',
    //     entityName: 'order',
    //     entityIds: [],
    //   },
    // };
    // logZoAIAction(payload);
    // const payload2: LogZoAIActionsRequest = {
    //   userId: userDetails?.id,
    //   body: {
    //     action: 'end',
    //     entityName: 'order',
    //     entityIds: [],
    //   },
    // };
    // return () => {
    //   logZoAIAction(payload2);
    // };
    return () => {
      const messageId = uuid.v4() as string;

      const textMessage = `${acceptedOrderIds.length} Orders have been accepted`;
      const message: MessagePayload = {
        cId: zoeyChannel,
        sId: userDetails?.id,
        type: MessageType.TEXT,
        cAt: moment().valueOf(),
        user: {
          lName: userDetails?.lastName,
          fName: userDetails?.firstName,
          mbl: userDetails?.mobile,
          //@ts-ignore
          email: userDetails?.email,
          id: userDetails?.id,
        },
        _id: messageId,
        chnType: '',
        _v: 2,
        text: textMessage,
      };
      // publishMessage(zoeyChannel, message, userDetails?.id);
    };
  }, []);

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

  console.log('selectedOrders: ', selectedOrders);

  return (
    <ZoeyPageContainer>
      <div className="zoey-pending-submitted-order">
        <div className="zoey-pending-submitted-order-header">
          <div className="zoey-pending-submitted-order-header-action">
            <COMMS_SVGS.RightArrow className="arrow" />
            <span
              style={theme.fontConfig.semiBold}
              className="comms-font-size-regular"
            >
              <span
                onClick={() => {
                  if (!openOrderDetails) {
                    dispatch(updateZoeyScreen('chat'));
                    dispatch(updateZoeyOrderStatus(undefined));
                  } else {
                    setOpenOrderDetails(false);
                  }
                }}
              >
                Back /
              </span>
              <span
                style={{ textDecoration: 'underline' }}
                onClick={() => {
                  dispatch(updateZoeyScreen('chat'));
                  dispatch(updateZoeyOrderStatus(undefined));
                  setOpenOrderDetails(false);
                }}
              >
                {' '}
                ZöAI Chat
              </span>
            </span>
          </div>
        </div>
        {openOrderDetails ? (
          renderOrderDetails()
        ) : (
          <>
            <ZoeyPageCustomHeader
              heading={`${response?.data?.totalRecords} Orders Pending Confirmation`}
              subheading="Review and take actions on the below orders"
              isLoading={response?.isLoading}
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
                wrapperClassName={'fixActionColumn'}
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
            orderList?.length !== 0 &&
            response?.data?.totalRecords !== orderList?.length ? (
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
