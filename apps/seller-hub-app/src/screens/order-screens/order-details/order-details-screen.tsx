import React, { useState } from 'react';
import './order-details-screen.scss';
import {
  SVGS,
  View,
  Text,
  OrderInfoCard,
  ProductLineCard,
  CommonButton,
  useOrderDetailsInfo,
  useOrderDetailsApi,
  TouchableOpacity,
  SELLER_WEBAPP_ROUTES,
  EmptyStateView,
  DiscountModal,
  OrderDiscountLevel,
  OrderStatusEnum,
  StatusBadge,
  getOrderStatusStyle,
  getOrderStatusText,
  OrderNoteDisplay,
} from '@zonofi/seller-hub';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  dispatch,
  getOrderStatus,
  getScreenOrientation,
  OrderDataLine,
  OrderDataSummary,
  PoOrderDetailsResponse,
  ProductCardVariant,
  ScreenOrientationType,
  updateExtraDetails,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { isEmpty } from 'lodash';
import { ScreenWrapper } from '../../../layout';
import { ReactComponent as ArrowRight } from '@zonofi/svg-icons/arrow_right.svg';
import { ReactComponent as EmptyProduct } from '@zonofi/svg-icons/empty-product.svg';
import { ReactComponent as OtherDetailsIcon } from '@zonofi/svg-icons/reports.svg';

interface Tabs {
  title: string;
  icon: React.ReactNode;
}

export const OrderDetailsScreen: React.FC = () => {
  const navigate = useNavigate();
  const { orderId } = useParams();
  const [searchParams] = useSearchParams();
  const orderNumId = searchParams.get('orderId');
  const orderStatus = useAppSelector(getOrderStatus);
  const screenOrientation = useAppSelector(getScreenOrientation);

  const {
    poDetailsData,
    handleUpdate,
    onRemovePress,
    onCancelOrder,
    onAcceptOrder,
    onLineDiscountRemove,
    cancelOrderRes,
    approvePoResponse,
    onPlaceOrder,
    checkoutApiResponse,
    currentOrderId,
    onApplyDiscount,
    onReplacePress,
  } = useOrderDetailsApi({ orderId });

  const { orderRelatedInfo } = useOrderDetailsInfo(
    poDetailsData as PoOrderDetailsResponse
  );

  const [showDiscountModal, setShowDiscountModal] = useState(false);
  const [showOrderSummary, setShowOrderSummary] = useState(false);
  const [lineDiscountData, setLineDiscountData] = useState<OrderDataLine>();
  const [orderLineDiscountData, setOrderLineDiscountData] =
    useState<OrderDataSummary>();
  const [orderDiscountType, setOrderDiscountType] =
    useState<OrderDiscountLevel>();
  const [selectedTab, setSelectedTab] = useState<number>(0);

  const getOrderSummaryData = (): OrderDataSummary | undefined => {
    if (!poDetailsData) return;

    const validLines = poDetailsData.lines.filter(
      (line) =>
        typeof line.productVariantId === 'number' &&
        !isNaN(line.productVariantId)
    );

    return {
      total: Number(poDetailsData.total),
      tax: Number(poDetailsData.tax),
      totalWithTax: Number(poDetailsData.totalWithTax),
      discount: Number(poDetailsData.discount),
      lines: validLines.map(
        (line): OrderDataLine => ({
          price: Number(line.unitPrice),
          newQty: Number(line.newQnty),
          quantity: Number(line.quantity),
          packSize: line.packSize,
          productVariantId: line.productVariantId,
        })
      ),
    };
  };

  const onAddOrderLevelDiscount = () => {
    const summary = getOrderSummaryData();
    if (summary) setOrderLineDiscountData(summary);

    setOrderDiscountType('order');
    setShowOrderSummary(false);
    setShowDiscountModal(true);
  };

  const onShowOrderSummary = () => {
    const summary = getOrderSummaryData();
    if (summary) setOrderLineDiscountData(summary);

    setShowOrderSummary(true);
    setShowDiscountModal(true);
  };

  const onAddComponentPress = () => {
    dispatch(
      updateExtraDetails({
        customerName: poDetailsData?.customerFirmName ?? 'N/A',
        orderRefCode: poDetailsData?.refOrderNumber ?? 'N/A',
        customerId: poDetailsData?.customerId ?? '',
        variantType: ProductCardVariant.ORDER_ADD,
        poFileId: poDetailsData?.pofileId,
      })
    );
    navigate(`${SELLER_WEBAPP_ROUTES.ADD_PRODUCT}/${currentOrderId}`);
  };

  const RightAddComponent = () => (
    <TouchableOpacity
      className="header-right-container"
      onPress={onAddComponentPress}
    >
      <Text className="header-right-container-text font-semibold">
        {'+ Add'}
      </Text>
    </TouchableOpacity>
  );

  const tabs: Tabs[] = [
    {
      title: 'Items',
      icon: (
        <EmptyProduct
          width={20}
          height={20}
          color={`${selectedTab === 0 ? '#32A7E8' : '#8c8c8c'}`}
        />
      ),
    },
    {
      title: 'Other Details',
      icon: (
        <OtherDetailsIcon
          width={20}
          height={20}
          color={`${selectedTab === 1 ? '#32A7E8' : '#8c8c8c'}`}
        />
      ),
    },
  ];

  const renderTabs = (tabs?: Tabs[]) => (
    <View className="order-details-tabs">
      {tabs?.map((tab, idx) => (
        <View
          className={`order-details-tabs-tab ${
            selectedTab === idx ? 'active' : ''
          }`}
          onPress={() => setSelectedTab(idx)}
          key={idx}
        >
          {tab.icon}
          <Text
            className={`order-details-tabs-tab-text font-semibold ${
              selectedTab === idx ? 'active' : ''
            }`}
          >
            {tab.title}
          </Text>
        </View>
      ))}
    </View>
  );

  console.log('poDetailsData?.orderState', poDetailsData?.orderState);

  return (
    <>
      <ScreenWrapper
        headerProps={{
          title: 'Order Details',
          onLeftPress: () => navigate(-1),
          ...(poDetailsData?.orderState === 'Approved' ||
          poDetailsData?.orderState === 'Billed'
            ? {}
            : {
                rightIcons: [
                  { icon: <RightAddComponent />, allowCustomStyle: true },
                ],
              }),
        }}
        tabs={renderTabs(tabs)}
      >
        {selectedTab === 0 ? (
          <>
            <View
              className={
                screenOrientation === ScreenOrientationType.PORTRAIT
                  ? 'order-details-container'
                  : undefined
              }
            >
              <View className="order-details-summary-card">
                {poDetailsData?.orderState && (
                  <StatusBadge
                    status={getOrderStatusText(poDetailsData?.orderState ?? '')}
                    style={getOrderStatusStyle(poDetailsData?.status ?? '')}
                  />
                )}
                <Text className="order-details-summary-card-heading font-semibold">
                  {`Order from ${poDetailsData?.customerFirmName ?? 'N/A'}`}
                </Text>

                {orderRelatedInfo?.map((item) => (
                  <OrderInfoCard
                    key={item.id}
                    icon={item.icon}
                    title={item.title}
                    value={item.value}
                  />
                ))}
              </View>

              <View className="order-details-product-card">
                {isEmpty(poDetailsData?.lines) ? (
                  <EmptyStateView
                    imageSrc={SVGS.NoProductIcon}
                    message="No Products found"
                  />
                ) : (
                  <>
                    <Text className="order-details-product-card-title font-semibold">
                      {`${poDetailsData?.lines.length} Products`}
                    </Text>

                    <View className="order-details-products-wrapper">
                      {poDetailsData?.lines.map((lineItem, index) => (
                        <ProductLineCard
                          key={`${lineItem.productVariantId}-${index}`}
                          lineItem={lineItem}
                          onRemovePress={onRemovePress}
                          handleUpdate={handleUpdate}
                          onLineDiscountRemove={onLineDiscountRemove}
                          showRemoveLine={poDetailsData?.lines?.length > 1}
                          onAddingLineDiscount={(data, discountType) => {
                            setLineDiscountData(data);
                            setShowDiscountModal(true);
                            setShowOrderSummary(false);
                            setOrderDiscountType(discountType);
                          }}
                          onReplacePress={onReplacePress}
                        />
                      ))}
                    </View>
                  </>
                )}
              </View>
            </View>

            {!isEmpty(poDetailsData) && (
              <View className="order-details-bottom-container">
                <View className="order-details-bottom-container-view">
                  <TouchableOpacity onPress={onShowOrderSummary}>
                    <Text className="order-details-bottom-container-text font-medium">
                      {'View Order Summary'}
                    </Text>
                  </TouchableOpacity>

                  {(
                    [
                      OrderStatusEnum.ADDING_ITEMS,
                      OrderStatusEnum.SUBMITTED_BY_CUSTOMER,
                    ] as string[]
                  ).includes(orderStatus) && (
                    <>
                      <View className="order-details-bottom-container-border" />
                      <TouchableOpacity onPress={onAddOrderLevelDiscount}>
                        <Text className="order-details-bottom-container-text font-medium">
                          {'+ Add Order Level Discount'}
                        </Text>
                      </TouchableOpacity>
                    </>
                  )}
                </View>
                <View
                  className={`order-details-button-view ${orderStatus?.toLowerCase()}`}
                >
                  {orderStatus === OrderStatusEnum.SUBMITTED_BY_CUSTOMER && (
                    <>
                      <CommonButton
                        text="Cancel Order"
                        buttonStyle="cancel-button-view"
                        onPress={onCancelOrder}
                        spinnerColor={'white'}
                        endIcon={SVGS.CloseWhite}
                        spinnerStyle="cancel-button-view-spinner"
                        loading={cancelOrderRes.isLoading}
                        spinnerSize={20}
                      />
                      <CommonButton
                        text="Accept Order"
                        buttonStyle="accept-button-view"
                        onPress={onAcceptOrder}
                        endIcon={<ArrowRight color="#ffffff" />}
                        spinnerStyle="accept-button-view-spinner"
                        spinnerColor={'white'}
                        spinnerSize={20}
                        loading={approvePoResponse.isLoading}
                      />
                    </>
                  )}

                  {orderStatus === OrderStatusEnum.ADDING_ITEMS && (
                    <CommonButton
                      text="Place Order"
                      onPress={onPlaceOrder}
                      spinnerStyle="accept-button-view-spinner"
                      loading={checkoutApiResponse.isLoading}
                      spinnerColor={'white'}
                    />
                  )}
                  {orderStatus === OrderStatusEnum.APPROVED && (
                    <CommonButton
                      text="Upload Invoice"
                      onPress={() => {
                        navigate(
                          `${SELLER_WEBAPP_ROUTES.READY_TO_DISPATCH}/${
                            poDetailsData?.pofileId
                          }?customerName=${
                            poDetailsData?.customerName || 'N/A'
                          }&orderNo=${
                            poDetailsData?.refOrderNumber
                          }&customerId=${
                            poDetailsData?.customerId
                          }&refOrderNo=${
                            poDetailsData?.refOrderNumber
                          }&orderNumId=${orderNumId}`
                        );
                      }}
                    />
                  )}
                </View>
              </View>
            )}
          </>
        ) : (
          <OrderNoteDisplay
            orderNoteData={poDetailsData?.notes as Record<string, any>}
            customerId={poDetailsData?.customerId}
            shippingAddress={poDetailsData?.shippingAddress}
          />
        )}
      </ScreenWrapper>

      <DiscountModal
        open={showDiscountModal}
        onClose={() => setShowDiscountModal(false)}
        onApply={onApplyDiscount}
        data={lineDiscountData as OrderDataLine}
        orderDiscountType={orderDiscountType as OrderDiscountLevel}
        orderSummary={orderLineDiscountData}
        orderLevelDiscount={poDetailsData?.orderDiscount}
        isOrderSummary={showOrderSummary}
      />
    </>
  );
};
