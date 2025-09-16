import React, { useMemo } from 'react';
import { View } from 'react-native';
import { FlashList } from '@shopify/flash-list/src';
import {
  ComOrderData,
  ComOrderDataLine,
  CreateOrderResponse,
  OrderImportSourceEnum,
  OrderStatusEnum,
  OrderedUserType,
  PoOrderDetailsResponse,
  closeChatActionDrawer,
  dispatch,
  extractDataFromOrder,
  extractDataFromPO,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  updateReOrderProductList,
  updateReorderCustomerId,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  ACTUAL_WIDTH,
  AddProductToOrderModalType,
  ListShimmerLoader,
  MediaReferencesComponent,
  OrderDetailSummaryCard,
  OrderDetailsEditModalGroup,
  OrderDetailsEditModalGroupRefObject,
  OrderDetailsFooter,
  OrderDiscountLevel,
  OrderOtherDetailsCard,
  OrderStackNavProps,
  ProductEditCard,
  ScreenWrapper,
  Strings,
  TabView,
  Text,
  ZONOAPPROUTES,
  colors,
  getFormattedNumber,
  getOrderStatus,
  globalStyles,
  useOrderDetailsActions,
  useOrderDetailsFetch,
  useOrderDetailsPermissions,
  useOrderDetailsSideEffects,
} from '@zonofi/zono-app';
import { isUndefined } from 'lodash';
import moment from 'moment';
import PagerView from 'react-native-pager-view';
import { ActivityIndicator } from 'react-native-paper';

const SLIDER_MARGIN = 25;
const SLIDER_HEIGHT = 36;
const SAFE_MARGINS = SLIDER_MARGIN * 2;

export const OrderDetailsEditScreen: React.FC<
  OrderStackNavProps<'OrderDetailsScreen'>
> = ({ navigation, route }) => {
  // route params
  const {
    orderId,
    fromDaybook: isDaybook,
    customerId: routeCustomerId,
    fromCreateOrder: isCreateOrderFlow,
  } = route.params || {};
  const isPOFile = React.useMemo(() => isNaN(Number(orderId)), [orderId]);

  // local, redux state
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);
  const sellerWorkspaceId = React.useMemo(
    () => selectedPrincipal?.principalWorkspaceId || workspaceId,
    [selectedPrincipal, workspaceId]
  );
  const customerId = React.useMemo(
    () => selectedPrincipal?.inviteId || routeCustomerId || '',
    [selectedPrincipal, routeCustomerId]
  );

  const { getOrder, orderResponse, poFileResponse, poOrderSourceFiles } =
    useOrderDetailsFetch(orderId, sellerWorkspaceId, customerId);

  const data: ComOrderData = React.useMemo(() => {
    if (!isPOFile) {
      return extractDataFromOrder(orderResponse?.data as CreateOrderResponse);
    }
    return extractDataFromPO(poFileResponse?.data as PoOrderDetailsResponse);
  }, [isPOFile, orderResponse, poFileResponse]);

  const [editLines, setEditLines] = React.useState<ComOrderDataLine[]>(
    data?.lines || []
  );

  const [orderDetailsSummary, setOrderDetailsSummary] =
    React.useState<ComOrderData>(data);
  const [modalType, setModalType] = React.useState<AddProductToOrderModalType>(
    AddProductToOrderModalType.ADD_PRODUCT
  );
  const [orderDiscountType, setOrderDiscountType] =
    React.useState<OrderDiscountLevel>(OrderDiscountLevel.ITEM);
  const [selectedLine, setSelectedLine] = React.useState<ComOrderDataLine>();

  const subHeaderText = React.useMemo(() => {
    const todayDate = moment().format('DD-MM-YYYY');
    const currentDate = moment(orderDetailsSummary?.createdDate).format(
      'DD-MM-YYYY'
    );

    return orderDetailsSummary?.createdDate
      ? `${todayDate === currentDate ? 'Today - ' : ''} ${moment(
          orderDetailsSummary.createdDate
        ).format('Do MMMM hh:mm A')}`
      : '';
  }, [orderDetailsSummary?.createdDate]);

  const currentOrderId = useMemo(() => {
    if (!isPOFile) return orderId;
    else {
      const { lines = [] } = orderDetailsSummary || {};
      const mappedLines = lines.filter(({ orderId }) => !isUndefined(orderId));
      return mappedLines?.[0]?.orderId?.toString() || '';
    }
  }, [isPOFile, orderDetailsSummary, orderId]);

  const {
    onSaveChanges,
    onAddNewProduct,
    onRemapProduct,
    onApplyDiscount,
    onDelete,
    onSubmitOrder,
    onAcceptOrder,
    editOrderResponse,
    replaceOrderLineResponse,
    approveOrderResponse,
    approvePoResponse,
    checkoutResponse,
    remapOrderResponse,
  } = useOrderDetailsActions({
    sellerWorkspaceId,
    customerId,
    currentOrderId,
    selectedLine,
    setEditLines,
    setOrderDetailsSummary,
    orderDetailsSummary,
    setSelectedLine,
    editLines,
    isPOFile,
    data,
    orderId,
  });

  const { allowEdit, isSubmitOrder, isAcceptOrder, isCancelOrder } =
    useOrderDetailsPermissions({
      orderStatus: data?.status as OrderStatusEnum,
      userType: data?.userType as OrderedUserType,
    });

  const isSuccessButtonLoading = React.useMemo(
    () =>
      checkoutResponse.isLoading ||
      approvePoResponse.isLoading ||
      approveOrderResponse.isLoading,
    [checkoutResponse, approvePoResponse, approveOrderResponse]
  );

  const isRenderFooter = React.useMemo(
    () => isCancelOrder || isSubmitOrder || isAcceptOrder,
    [isCancelOrder, isSubmitOrder, isAcceptOrder]
  );

  const isLoading = React.useMemo(() => {
    if (!isPOFile) {
      return orderResponse.isLoading || orderResponse.isUninitialized;
    }
    return poFileResponse.isLoading || poFileResponse.isUninitialized;
  }, [orderResponse, poFileResponse]);

  // ref
  const orderDetailsEditModalGroupRef =
    React.useRef<OrderDetailsEditModalGroupRefObject>(null);

  // callbacks
  const handleReorderModalPress = React.useCallback(() => {
    orderDetailsEditModalGroupRef?.current?.showReorderModal();
  }, []);
  const showAddProductModal = React.useCallback(() => {
    orderDetailsEditModalGroupRef?.current?.showAddProductModal();
  }, []);

  const showDiscountModal = () => {
    orderDetailsEditModalGroupRef?.current?.showDiscountModal();
  };
  const showOrderLineDetailModal = () => {
    orderDetailsEditModalGroupRef?.current?.showOrderLineDetailModal();
  };
  const showOrderSummaryModal = () => {
    orderDetailsEditModalGroupRef?.current?.showOrderSummaryModal();
  };
  const showOrderTagModal = () => {
    orderDetailsEditModalGroupRef?.current?.showOrderTagModal();
  };
  const showCancelOrderModal = React.useCallback(() => {
    orderDetailsEditModalGroupRef?.current?.showCancelOrderModal();
  }, []);

  // modal handler
  const onOpenAddProductModal = () => {
    setModalType(AddProductToOrderModalType.ADD_PRODUCT);
    showAddProductModal();
  };
  const onOpenRemapProductModal = (orderLine: ComOrderDataLine) => {
    setSelectedLine(orderLine);
    setModalType(AddProductToOrderModalType.REMAP_PRODUCT);
    showAddProductModal();
  };
  const onOpenDiscountModal = (
    line: ComOrderDataLine | undefined,
    discountType = OrderDiscountLevel.ITEM
  ) => {
    if (line) {
      setSelectedLine(line);
    }
    setOrderDiscountType(discountType);
    showDiscountModal();
  };

  const onOpenOrderLineDetailModal = (line: ComOrderDataLine) => {
    setSelectedLine(line);
    showOrderLineDetailModal();
  };
  // actions
  const handleReorderClick = () => {
    dispatch(updateReOrderProductList(data.lines));
    dispatch(updateReorderCustomerId(data.customerId));
    handleReorderModalPress();
  };
  const onGoBack = React.useCallback(() => {
    isCreateOrderFlow
      ? // @ts-ignore
        navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
          screen: ZONOAPPROUTES.THREAD_SCREEN,
        })
      : navigation.canGoBack() && navigation.goBack();
    dispatch(closeChatActionDrawer());
  }, [isCreateOrderFlow, navigation]);

  // side effects
  useOrderDetailsSideEffects({
    data,
    remapOrderResponse,
    editOrderResponse,
    replaceOrderLineResponse,
    approveOrderResponse,
    approvePoResponse,
    checkoutResponse,
    setEditLines,
    setOrderDetailsSummary,
    orderDetailsSummary,
    editLines,
    isCreateOrderFlow: !!isCreateOrderFlow,
    isSubmitOrder,
    isPOFile,
    getOrder,
    onGoBack,
  });

  const RenderHeader = () => (
    <View>
      {isLoading ? (
        <ListShimmerLoader listItemCount={1} />
      ) : (
        <>
          <OrderDetailSummaryCard
            data={orderDetailsSummary}
            onPressTags={showOrderTagModal}
            isShowSummary={!isRenderFooter}
          />
          {Boolean(editLines?.length) && (
            <Text
              style={[
                globalStyles.pL16,
                globalStyles.pT10,
                globalStyles.ttHovesDemiBold10,
                globalStyles.lineHeight18,
                globalStyles.letterSpaceOneAndtwoTenth,
                globalStyles.pB4,
                { color: colors['lightTheme'].primaryTextBlack },
              ]}
            >
              {`${getFormattedNumber(editLines?.length || 0)} ${
                editLines?.length === 1
                  ? Strings.PRODUCT_ORDERED
                  : Strings.PRODUCTS_ORDERED
              }`}
            </Text>
          )}
        </>
      )}
    </View>
  );

  const RenderFooter = () => {
    return (
      <OrderDetailsFooter
        netOrderValue={String(orderDetailsSummary?.totalWithTax) || '0'}
        onOpenDiscountModal={onOpenDiscountModal}
        isSubmitOrder={isSubmitOrder}
        isAcceptOrder={isAcceptOrder}
        isCancelOrder={isCancelOrder}
        onAcceptOrder={onAcceptOrder}
        onSubmitOrder={onSubmitOrder}
        onShowOrderSummary={showOrderSummaryModal}
        onShowCancelOrder={showCancelOrderModal}
        isSuccessButtonLoading={isSuccessButtonLoading}
      />
    );
  };

  const scenelist = [
    { key: 'first', title: Strings.ITEMS },
    { key: 'second', title: Strings.ORDER_DETAILS },
  ];

  const renderList = (route: { key: any }) => {
    switch (route.key) {
      case 'first':
        return (
          <View key={route.key} style={[globalStyles.flex1]}>
            {poOrderSourceFiles.length > 0 && (
              <MediaReferencesComponent
                sourceFiles={poOrderSourceFiles}
                onViewPress={() =>
                  //@ts-ignore
                  navigation.navigate(ZONOAPPROUTES.CART_STACK, {
                    screen: ZONOAPPROUTES.MEDIA_REFERENCE_SCREEN,
                  })
                }
                onItemPress={(item) => {
                  //@ts-ignore
                  navigation.navigate(ZONOAPPROUTES.CART_STACK, {
                    screen: ZONOAPPROUTES.MEDIA_REFERENCE_SCREEN,
                    params: { data: item },
                  });
                }}
              />
            )}
            <RenderHeader />
            <FlashList
              data={isLoading ? [] : editLines}
              renderItem={({ item }) => {
                return (
                  <ProductEditCard
                    data={item}
                    onSave={onSaveChanges}
                    onDelete={onDelete}
                    isEditable={allowEdit}
                    isRemapable={
                      allowEdit &&
                      data?.importSource !== OrderImportSourceEnum.MANUAL
                    }
                    onRemap={onOpenRemapProductModal}
                    onOpenDiscountModal={onOpenDiscountModal}
                    onOpenOrderLineDetailModal={onOpenOrderLineDetailModal}
                  />
                );
              }}
              estimatedItemSize={40}
              keyboardShouldPersistTaps={'never'}
              ListEmptyComponent={
                isLoading ? (
                  <ActivityIndicator size={'small'} style={globalStyles.mT16} />
                ) : null
              }
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ ...globalStyles.pB10 }}
            />
          </View>
        );
      case 'second':
        return <OrderOtherDetailsCard data={data} />;
      default:
        return null;
    }
  };

  return (
    <ScreenWrapper
      containerStyle={[{ backgroundColor: colors['lightTheme'].background }]}
      backgroundColor={colors['lightTheme'].white}
    >
      <TabView
        currScreenName={ZONOAPPROUTES.ORDER_DETAILS_SCREEN}
        SceneList={scenelist}
        renderScene={renderList}
        tabBarConfig={{
          height: SLIDER_HEIGHT,
          safeMargins: SAFE_MARGINS,
          tabContainerStyle: { marginTop: 20 },
          tabsTextColor:
            colors['lightTheme'].screenTabHeaderColors.tabsTextColor,
          tabSliderTextColor:
            colors['lightTheme'].screenTabHeaderColors.tabSliderTextColor,
          tabViewBackgroundColor:
            colors['lightTheme'].screenTabHeaderColors.tabViewBackgroundColor,
          tabSliderBackgroundColor:
            colors['lightTheme'].screenTabHeaderColors.tabSliderBackgroundColor,
          tabViewTextColor:
            colors['lightTheme'].screenTabHeaderColors.tabViewTextColor,
          internalItemPaddingHorizontal: 20,
          showHeader: true,
          onPlusIconPress: allowEdit && onOpenAddProductModal,
          onReorderClick:
            !isUndefined(orderDetailsSummary?.status) &&
            getOrderStatus(orderDetailsSummary?.status) !== Strings.DRAFT &&
            !isDaybook &&
            handleReorderClick,
        }}
        headerProps={{
          headerText: Strings.ORDER_DETAILS,
          showNavigator: true,
          headerTextWidth: ACTUAL_WIDTH * 0.7,
          truncateText: false,
          onGoBack: onGoBack,
          subHeaderText: subHeaderText,
          showAddIcon: true,
          showReorder: true,
        }}
      />
      {isRenderFooter && <RenderFooter />}
      <OrderDetailsEditModalGroup
        ref={orderDetailsEditModalGroupRef}
        status={data?.status}
        modalType={modalType}
        orderLines={editLines}
        onAddNewProduct={onAddNewProduct}
        onDelete={onDelete}
        onSave={onSaveChanges}
        onRemapProduct={onRemapProduct}
        onApplyDiscount={onApplyDiscount}
        orderDiscountType={orderDiscountType}
        selectedLine={selectedLine as ComOrderDataLine}
        orderSummary={orderDetailsSummary}
        orderId={currentOrderId}
        getOrder={getOrder}
        orderLevelDiscount={data?.orderDiscount}
      />
    </ScreenWrapper>
  );
};
