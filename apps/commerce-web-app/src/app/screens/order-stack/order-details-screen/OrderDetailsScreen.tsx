import React, { useContext, useEffect, useState } from 'react';
import {
  colors,
  currencyFormat,
  LinearGradientCard,
  LoadingSpinner,
  OrderStatus,
  SharedDataContext,
  Strings,
} from '@zonofi/shared';
import {
  OrderDetailSort,
  OrderDetailsSummary,
  OrderDetailsTable,
  OrdersFloatingNav,
  OrderSummaryHeader,
} from '@zonofi/commerce-order-stack';
import {
  getActiveOrder,
  getToken,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useLazyGetOrderDetailQuery,
  useLazyGetFulfillmentLocationsQuery,
  useLazyGetPrincipalLedgerBalanceQuery,
  OrderLine,
  dispatch,
  updateAppParams,
} from '@zonofi/seller-rtk-store';
import { ROUTES } from '../../../navigation';
import { View } from 'react-native';
import { ProductsModal } from '@zonofi/commerce-products-stack';
import { useNavigate, useSearchParams } from 'react-router-dom';

export const OrderDetailsScreen: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [fetchLocation] = useLazyGetFulfillmentLocationsQuery();
  const orderDetails = useAppSelector(getActiveOrder);
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const workspaceId = principalWorkspaceDetails?.sellerId;
  const inviteId = principalWorkspaceDetails?.inviteId;
  const tokenValue = useAppSelector(getToken);
  const [fetch, response] = useLazyGetOrderDetailQuery();
  const [fetchPrincipalLedger, principalLedgerResponse] =
    useLazyGetPrincipalLedgerBalanceQuery();
  const [modalVisible, setModalVisible] = useState(false);
  const [filterType, setFilterType] = useState('ALL');
  const [orderData, setOrderData] = useState<OrderLine[]>([]);
  const [openModal, setOpenModal] = useState(false);
  const activeOrder = useAppSelector(getActiveOrder);
  const orderId = parseInt(
    searchParams.get('oid') || activeOrder?.id?.toString()
  );

  const { sharedContext, setSharedContext } = useContext(SharedDataContext);


  const handleShowModal = () => {
    setModalVisible(true);
  };

  useEffect(() => {
    setSharedContext &&
      setSharedContext({
        orderId: activeOrder?.id,
        route: activeOrder?.status === OrderStatus.WAITING_FOR_CONFIRMATION ? '' : ROUTES.PRINCIPAL_ORDER_DETAILS_SCREEN,
      });
  }, [activeOrder])

  useEffect(() => {
    if (sharedContext?.orderUpdated) {
      navigate(ROUTES.PRINCIPAL_ORDER_LIST);
    }
  }, [sharedContext])

  React.useEffect(() => {
    fetchLocation({
      principalWorkspaceId: workspaceId,
      inviteId: inviteId,
    });
  }, [workspaceId, inviteId]);

  React.useEffect(() => {
    dispatch(
      updateAppParams({
        route: 'orderDetails',
        queryParams: activeOrder?.status,
      })
    );
  }, [activeOrder]);

  React.useEffect(() => {
    fetchPrincipalLedger({
      workspaceId: principalWorkspaceDetails?.customerId,
      params: {
        partyWorkspaceId: principalWorkspaceDetails?.id,
        fromDate: '01/04/2022',
        toDate: '31/03/2023',
      },
    });
  }, [principalWorkspaceDetails]);

  React.useEffect(() => {
    if (workspaceId && orderId && tokenValue) {
      fetch({
        workspaceId: workspaceId,
        orderId: orderId,
      });
    }
  }, [workspaceId, tokenValue]);

  const onSort = (val) => {
    if (orderData.length > 0) {
      switch (val) {
        case 'ALL':
          setOrderData(orderData);
          break;
        case 'QASC':
          setOrderData(
            orderData.slice().sort((a, b) => a.quantity - b.quantity)
          );

          break;
        case 'QDESC':
          setOrderData(
            orderData.slice().sort((a, b) => b.quantity - a.quantity)
          );
          break;
        case 'VASC':
          setOrderData(
            orderData
              .slice()
              .sort((a, b) => a.linePriceWithTax - b.linePriceWithTax)
          );
          break;
        case 'VDESC':
          setOrderData(
            orderData
              .slice()
              .sort((a, b) => b.linePriceWithTax - a.linePriceWithTax)
          );
          break;
      }
      return;
    }
  };

  const summaryData = [
    {
      label: Strings.TOTAL_ITEMS_COUNT,
      value: orderDetails?.totalQuantity,
      color: colors.white.color,
    },
    {
      label: Strings.ORDER_VALUE,
      value: currencyFormat.format(parseInt(orderDetails?.subTotal)),
      color: null,
    },
    {
      label: Strings.DISCOUNT,
      value: orderDetails?.discount
        ? currencyFormat.format(orderDetails?.discount)
        : 0,
      color: colors.manatee.color,
    },
    {
      label: Strings.TOTAL_ORDER_VALUE,
      value: currencyFormat.format(orderDetails?.subTotalWithTaxAmount),
      color: colors.white.color,
    },
    {
      label: Strings.TAX,
      value: currencyFormat.format(orderDetails?.taxAmount),
      color: colors.white.color,
    },
    {
      label: Strings.NET_ORDER_VALUE,
      value: currencyFormat.format(parseInt(orderDetails?.subTotalWithTax)),
      color: colors.mediumAquamarine.color,
    },
  ];

  const filterData = [
    { title: 'Show All', value: 'ALL' },
    { title: 'Quantity (Low to High)', value: 'QASC' },
    { title: 'Quantity (High to Low)', value: 'QDESC' },
    { title: 'Value (Low to High)', value: 'VASC' },
    { title: 'Value (High to Low)', value: 'VDESC' },
  ];

  const handleConfirmFilter = (selectedValue: string) => {
    onSort(selectedValue);
    setFilterType(selectedValue);
    setModalVisible(false);
  };

  useEffect(() => {
    if (activeOrder) setOrderData(activeOrder?.orderLine);
  }, [activeOrder]);

  return (
    <>
      <LinearGradientCard cardStyle={{ flex: 1 }}>
        {response.isLoading ? (
          <LoadingSpinner size={'large'} />
        ) : (
          <>
            <OrderSummaryHeader
              navigate={() => {
                navigate(
                  principalWorkspaceDetails?.type === 'S'
                    ? `${ROUTES.SALES_ORDER_LIST}`
                    : `${ROUTES.PRINCIPAL_ORDER_LIST}`
                );
                dispatch(
                  updateAppParams({
                    route: '',
                    queryParams: '',
                  })
                );
              }}
              summaryData={summaryData}
            />
            <OrderDetailsSummary
              orderDetails={activeOrder}
              outstandingAmount={Math.abs(
                principalLedgerResponse.data?.closingBalance ?? 0
              )}
              filterType={filterType}
              handleShowModal={handleShowModal}
            />
            <OrderDetailsTable
              orderStatus={response.data?.status}
              orderLineData={activeOrder?.orderLine}
              workspaceId={workspaceId}
              orderId={orderId}
            />
            <View>
              {modalVisible && (
                <OrderDetailSort
                  modalVisible={modalVisible}
                  setModalVisible={setModalVisible}
                  filterData={filterData}
                  filterType={filterType}
                  setFilterType={setFilterType}
                  handleConfirm={handleConfirmFilter}
                />
              )}
            </View>
          </>
        )}
        {principalWorkspaceDetails?.type !== 'S' &&
          !['Billed', 'Confirmed', 'WaitingForCNF'].includes(
            response?.data?.status
          ) && (
            <OrdersFloatingNav
              openProducts={() => {
                setOpenModal(true);
              }}
            />
          )}
      </LinearGradientCard>
      {openModal && (
        <ProductsModal
          openModal={openModal}
          setOpenModal={setOpenModal}
          workspaceId={workspaceId}
        />
      )}
    </>
  );
};

export default OrderDetailsScreen;
