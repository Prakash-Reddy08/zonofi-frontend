import React, { useContext, useEffect, useState } from 'react';
import {
  checkRouteType,
  colors,
  COMMUNICATION_WEB_APP_ROUTES,
  currencyFormat,
  getCurrentFinancialYearDates,
  LinearGradientCard,
  LoadingSpinner,
  Strings,
  ThemeContext,
} from '@zonofi/shared';
import {
  OrderDetailSort,
  OrderDetailsSummary,
  OrderDetailsTable,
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
  getOrder,
  dispatch,
  updateChannelNavigation,
  getSelectedChannel,
} from '@zonofi/seller-rtk-store';
import { ROUTES } from '../../../navigation';
import { View } from 'react-native';
import { ProductsModal } from '@zonofi/commerce-products-stack';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { FloatingNav } from '@zonofi/commerce-design-system';
import LinearGradient from 'react-native-linear-gradient';

export const OrderDetailsScreen: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [fetchLocation] = useLazyGetFulfillmentLocationsQuery();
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
  const orderId = parseInt(searchParams.get('oid'));
  const selectedChannel = useAppSelector(getSelectedChannel);

  const handleShowModal = () => {
    setModalVisible(true);
  };
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  React.useEffect(() => {
    fetchLocation({
      principalWorkspaceId: workspaceId,
      inviteId: inviteId,
    });
  }, [workspaceId, inviteId]);

  React.useEffect(() => {
    fetchPrincipalLedger({
      workspaceId: principalWorkspaceDetails?.customerId,
      params: {
        partyWorkspaceId: principalWorkspaceDetails?.id,
        fromDate: getCurrentFinancialYearDates().fiscalStart,
        toDate: getCurrentFinancialYearDates().fiscalEnd,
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
              .sort(
                (a, b) =>
                  a.proratedLinePriceWithTax - b.proratedLinePriceWithTax
              )
          );
          break;
        case 'VDESC':
          setOrderData(
            orderData
              .slice()
              .sort(
                (a, b) =>
                  b.proratedLinePriceWithTax - a.proratedLinePriceWithTax
              )
          );
          break;
      }
      return;
    }
  };

  const summaryData = [
    {
      label: Strings.TOTAL_ITEMS_COUNT,
      value: response.data?.orderLine?.length,
      color: theme.text.primary,
    },
    {
      label: Strings.ORDER_VALUE,
      value: currencyFormat.format(parseFloat(response.data?.subTotal) ?? 0),
      color: null,
    },
    {
      label: Strings.DISCOUNT,
      value: currencyFormat.format(response.data?.discount ?? 0),
      color: colors.manatee.color,
    },
    {
      label: Strings.TOTAL_ORDER_VALUE,
      value: currencyFormat.format(response.data?.subTotalWithTaxAmount ?? 0),
      color: theme.text.primary,
    },
    {
      label: Strings.TAX,
      value: currencyFormat.format(response.data?.taxAmount ?? 0),
      color: theme.text.primary,
    },
    {
      label: Strings.NET_ORDER_VALUE,
      value: currencyFormat.format(
        parseFloat(response.data?.subTotalWithTax) ?? 0
      ),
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
    if (activeOrder)
      setOrderData(
        activeOrder?.orders?.find((x) => x.id === orderId)?.orderLine
      );
  }, [activeOrder]);

  const checkSales =
    checkRouteType(principalWorkspaceDetails?.type) === 'sales';

  const checkCommunication =
    checkRouteType(principalWorkspaceDetails?.type) === 'communication';

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{ flex: 1, paddingBottom: '0.2%' }}
    >
      <LinearGradientCard
        cardStyle={{
          flex: 1,
          width: '99%',
          height: '98%',
          borderRadius: 10,
          marginHorizontal: 10,
          marginVertical: 10,
        }}
      >
        {response.isLoading ? (
          <LoadingSpinner size={'large'} />
        ) : (
          <>
            <OrderSummaryHeader
              navigate={() => {
                if (checkCommunication) {
                  dispatch(updateChannelNavigation('orderBack'));
                  navigate(
                    `${COMMUNICATION_WEB_APP_ROUTES.CONVERSATION_SCREEN}?channelId=${selectedChannel?.id}`
                  );
                } else
                  navigate(
                    checkSales
                      ? `${ROUTES.SALES_ORDER_LIST}`
                      : `${ROUTES.PRINCIPAL_ORDER_LIST}`
                  );
              }}
              summaryData={summaryData}
              orderDetails={response?.data}
            />
            <OrderDetailsSummary
              orderDetails={response?.data}
              outstandingAmount={Math.abs(
                principalLedgerResponse.data?.closingBalance ?? 0
              )}
              filterType={filterType}
              handleShowModal={handleShowModal}
            />
            <OrderDetailsTable
              orderStatus={response.data?.status}
              orderLineData={response.data?.orderLine}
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
        {!checkSales &&
          !['Billed', 'Confirmed', 'WaitingForCNF'].includes(
            response?.data?.status
          ) && (
            <FloatingNav
              onPress={() => {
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
    </LinearGradient>
  );
};

export default OrderDetailsScreen;
