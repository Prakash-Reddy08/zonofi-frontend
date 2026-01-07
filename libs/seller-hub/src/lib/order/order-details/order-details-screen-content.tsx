import {
  APP_TYPE,
  OrderDataLine,
  OrderDataSummary,
  POLine,
  PoOrderDetailsResponse,
  ScreenOrientationType,
  UOM,
  getAppType,
  getOrderStatus,
  getScreenOrientation,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { isEmpty } from 'lodash';
import { useEffect, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ReactComponent as ArrowRight } from '@zonofi/svg-icons/arrow_right.svg';
import {
  CommonButton,
  EmptyStateView,
  ListSkeleton,
  StatusBadge,
} from '../../components';
import { getOrderStatusStyle, getOrderStatusText } from '../../helper';
import { OrderInfoCard } from './order-info-card';
import {
  OrderDiscountLevel,
  OrderProductUpdateType,
  OrderStatusEnum,
  SELLER_WEBAPP_ROUTES,
} from '../../constants';
import { useOrderDetailsApi, useOrderDetailsInfo } from '../hooks';
import { PNGS, SVGS } from '../../assets';
import { OrderLineCard } from '../order-line-card';
import { OrderNoteDisplay } from '../order-note';
import { TouchableOpacity } from '../../common';
import { useScroll } from '../../hooks';
import './order-details-screen-content.scss';
import { DiscountModal } from '../order-details-modal-group/discount-modal';
import { OrderDetailsModalGroup } from '../order-details-modal-group/order-details-modal-group';

interface OrderDetailsScreenContentProps {
  selectedTab?: number;
  setOrderData?: (state: PoOrderDetailsResponse) => void;
  selectedPricelist?: {
    pricelistId: string;
    pricelistName: string;
  };
  setSelectedPricelist: (val?: {
    pricelistId: string;
    pricelistName: string;
  }) => void;
}

export const OrderDetailsScreenContent: React.FC<
  OrderDetailsScreenContentProps
> = ({
  selectedTab = 0,
  setOrderData = () => {},
  selectedPricelist,
  setSelectedPricelist,
}) => {
  const navigate = useNavigate();
  const { orderId } = useParams();
  const appType = useAppSelector(getAppType);
  const [searchParams] = useSearchParams();
  const orderNumId = searchParams.get('orderId');
  const orderStatus = useAppSelector(getOrderStatus);
  const screenOrientation = useAppSelector(getScreenOrientation);
  const [showDiscountModal, setShowDiscountModal] = useState(false);
  const [openReplaceProductDrawer, setOpenReplaceProductDrawer] =
    useState<boolean>(false);
  const [openPricelistDrawer, setOpenPriceListDrawer] =
    useState<boolean>(false);

  const onSelectPricelist = (pricelistId: string, pricelistName: string) => {
    setSelectedPricelist({ pricelistId, pricelistName });
  };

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
    onApplyDiscount,
    onReplacePress,
    isLoading,
    onNotifyBuyer,
    notifyBuyerApiResponse,
  } = useOrderDetailsApi({
    orderId: orderId,
    setOpenReplaceProductDrawer,
  });

  const [showOrderSummary, setShowOrderSummary] = useState(false);
  const [lineDiscountData, setLineDiscountData] = useState<OrderDataLine>();
  const [orderLineDiscountData, setOrderLineDiscountData] =
    useState<OrderDataSummary>();
  const [orderDiscountType, setOrderDiscountType] =
    useState<OrderDiscountLevel>();
  const [uomList, setUomList] = useState<UOM[]>([]);
  const [uomModalState, setUomModalState] = useState<{
    open: boolean;
    line?: POLine;
  }>({
    open: false,
    line: undefined,
  });

  const openUomModal = (line: POLine) => {
    setUomModalState({ open: true, line });
    const base = line.productVariant.baseUOM;
    const additional = line.productVariant.additionalUOM;
    const uomList: UOM[] = [];
    if (base && !isEmpty(base))
      uomList.push({ uom: base, type: 'base', packSize: 1 });
    if (additional && !isEmpty(additional))
      uomList.push({
        uom: additional,
        type: 'additional',
        packSize: line.productVariant.packSize,
      });
    setUomList(uomList);
  };

  const closeUomModal = () => {
    setUomModalState({ open: false, line: undefined });
  };

  const onChangeUom = (uom: UOM) => {
    const lineItem = uomModalState.line;
    if (lineItem) {
      lineItem.selectedUom = uom;
      handleUpdate(
        {
          ...lineItem,
          newQnty: Number(lineItem.quantity) * uom.packSize,
          selectedUom: uom,
        },
        OrderProductUpdateType.QUANTITY
      );
    }
    closeUomModal();
  };

  const { orderRelatedInfo } = useOrderDetailsInfo(
    poDetailsData as PoOrderDetailsResponse
  );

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

  const { scrollRef, handleTouchStart, handleTouchMove, handleTouchEnd } =
    useScroll();

  useEffect(() => {
    if (!isEmpty(poDetailsData)) {
      setOrderData(poDetailsData);
    }
  }, [poDetailsData]);

  return (
    <>
      {selectedTab === 0 ? (
        <div
          className={
            screenOrientation === ScreenOrientationType.PORTRAIT
              ? 'order-details-container'
              : undefined
          }
          ref={scrollRef}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div className="order-details-summary-card">
            {poDetailsData?.orderState && (
              <StatusBadge
                status={getOrderStatusText(poDetailsData?.orderState ?? '')}
                style={getOrderStatusStyle(poDetailsData?.orderState ?? '')}
              />
            )}
            <span className="order-details-summary-card-heading font-semibold">
              {`Order from ${poDetailsData?.customerFirmName ?? 'N/A'}`}
            </span>

            {orderRelatedInfo?.map((item) => (
              <OrderInfoCard
                key={item.id}
                icon={item.icon}
                title={item.title}
                value={item.value}
              />
            ))}
            <div className="order-details-summary-card-priceList font-semibold">
              <img src={SVGS.PriceListIcon} width={20} height={20} />
              Price List:{' '}
              {selectedPricelist?.pricelistName && (
                <span className="font-semibold selected">
                  {selectedPricelist?.pricelistName}
                </span>
              )}
              <span
                onClick={() => {
                  setOpenPriceListDrawer?.(true);
                }}
                className="font-semibold"
              >
                {selectedPricelist?.pricelistName ? 'Replace' : 'Select'}
              </span>
            </div>
          </div>

          <div className="order-details-product-card">
            {isLoading ? (
              <ListSkeleton className="order-list-screen-skeleton" />
            ) : poDetailsData?.lines?.length ? (
              <>
                <span className="order-details-product-card-title font-semibold">
                  {`${poDetailsData?.lines.length < 10 ? `0${poDetailsData?.lines.length}` : `${poDetailsData?.lines.length}`} Products`}
                </span>

                <div className="order-details-products-wrapper">
                  {poDetailsData?.lines.map((lineItem, index) => {
                    return (
                      <OrderLineCard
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
                        openUomModal={openUomModal}
                      />
                    );
                  })}
                </div>
              </>
            ) : (
              <EmptyStateView
                imageSrc={PNGS.NoOrdersFound}
                message="No Products found"
              />
            )}
          </div>
        </div>
      ) : (
        <OrderNoteDisplay
          orderNoteData={poDetailsData?.notes as Record<string, any>}
          customerId={poDetailsData?.customerId}
          shippingAddress={poDetailsData?.shippingAddress}
        />
      )}
      {selectedTab === 0 && !isEmpty(poDetailsData) && (
        <div className="order-details-bottom-container">
          <div className="order-details-bottom-container-view">
            <TouchableOpacity onPress={onShowOrderSummary}>
              <span className="order-details-bottom-container-text font-medium">
                {'View Order Summary'}
              </span>
            </TouchableOpacity>

            {(
              [
                OrderStatusEnum.ADDING_ITEMS,
                OrderStatusEnum.SUBMITTED_BY_CUSTOMER,
              ] as string[]
            ).includes(orderStatus) && (
              <>
                <div className="order-details-bottom-container-border" />
                <TouchableOpacity onPress={onAddOrderLevelDiscount}>
                  <span className="order-details-bottom-container-text font-medium">
                    {'+ Add Order Level Discount'}
                  </span>
                </TouchableOpacity>
              </>
            )}
          </div>
          <div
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
              <>
                <CommonButton
                  text="Ask Confirmation"
                  onPress={onNotifyBuyer}
                  spinnerColor={'white'}
                  endIcon={<ArrowRight color="#ffffff" />}
                  spinnerStyle="accept-button-view-spinner"
                  loading={notifyBuyerApiResponse.isLoading}
                  spinnerSize={20}
                />
                <CommonButton
                  text="Checkout"
                  buttonStyle="accept-button-view"
                  onPress={onAcceptOrder}
                  endIcon={<ArrowRight color="#ffffff" />}
                  spinnerStyle="accept-button-view-spinner"
                  spinnerColor={'white'}
                  spinnerSize={20}
                  loading={checkoutApiResponse.isLoading}
                />
              </>
            )}
            {appType === APP_TYPE.SELLER_HUB &&
              orderStatus === OrderStatusEnum.APPROVED && (
                <CommonButton
                  text="Upload Invoice"
                  onPress={() => {
                    navigate(
                      `${SELLER_WEBAPP_ROUTES.READY_TO_DISPATCH}/${
                        poDetailsData?.pofileId
                      }?customerName=${
                        poDetailsData?.customerName || 'N/A'
                      }&orderNo=${poDetailsData?.refOrderNumber}&customerId=${
                        poDetailsData?.customerId
                      }&refOrderNo=${
                        poDetailsData?.refOrderNumber
                      }&orderNumId=${orderNumId}`
                    );
                  }}
                />
              )}
          </div>
        </div>
      )}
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
      <OrderDetailsModalGroup
        discount={{
          open: showDiscountModal,
          onClose: () => setShowDiscountModal(false),
          onApply: onApplyDiscount,
          data: lineDiscountData as OrderDataLine,
          orderDiscountType: orderDiscountType as OrderDiscountLevel,
          orderSummary: orderLineDiscountData,
          orderLevelDiscount: poDetailsData?.orderDiscount,
          isOrderSummary: showOrderSummary,
        }}
        replaceProduct={{
          open: openReplaceProductDrawer,
          onClose: () => setOpenReplaceProductDrawer(false),
        }}
        pricelist={{
          open: openPricelistDrawer,
          onClose: () => setOpenPriceListDrawer(false),
          onSelectPricelist: onSelectPricelist,
          selectedPriceList: selectedPricelist,
        }}
        uom={{
          open: uomModalState.open,
          onClose: closeUomModal,
          onUomChange: onChangeUom,
          selectedUOM: uomModalState.line?.selectedUom,
          uomList: uomModalState.line?.uomList ?? [],
        }}
      />
    </>
  );
};
