import React, { useEffect, useState } from 'react';
import { useSellerHubCart } from '../hooks/use-seller-hub-cart';
import {
  getExtraDetails,
  getWorkspaceId,
  POLine,
  useAppSelector,
  OrderDataLine,
  OrderDataSummary,
  ProductCardVariant,
  dispatch,
  updateExtraDetails,
  updateSearchKey,
  UOM,
  removeOrderPricelist,
  PoOrderShipping,
  getOrderDetailsData,
} from '@zonofi/zono-money-store';
import { TouchableOpacity } from '../../common';
import { isEmpty } from 'lodash';
import { CommonButton, EmptyStateView } from '../../components';
import { SVGS } from '../../assets';
import { OrderDetailsModalGroup, OrderLineCard } from '../../order';
import {
  OrderSummary,
  OrderSummaryCard,
} from '../cart-card/order-summary-card';
import {
  OrderDiscountLevel,
  OrderProductUpdateType,
  SELLER_WEBAPP_ROUTES,
} from '../../constants';
import { getFormattedAmount } from '@zonofi/common/functions/format-amount';
import { useNavigate } from 'react-router-dom';
import { ReactComponent as ArrowRight } from '@zonofi/svg-icons/arrow_right.svg';
import { ReactComponent as ArrowDown } from '@zonofi/svg-icons/arrow_down.svg';
import { ReactComponent as CartProductIcon } from '@zonofi/svg-icons/cart-product.svg';
import { ReactComponent as RemoveIcon } from '@zonofi/svg-icons/remove.svg';
import './cart-details-content.scss';
import { CartOtherDetails } from './other-details/cart-other-details';
import { LocationModal } from '../..';

interface CartDetailsContentProps {
  selectedTab: number;
  customerId: string;
}

export const CartDetailsContent: React.FC<CartDetailsContentProps> = ({
  selectedTab = 0,
  customerId = '',
}) => {
  const navigate = useNavigate();
  const workspaceId = useAppSelector(getWorkspaceId);
  const customerDetails = useAppSelector(getExtraDetails);

  const [orderSummary, setOrderSummary] = useState<OrderSummary>();
  const [showDiscountModal, setShowDiscountModal] = useState(false);
  const [showOrderSummary, setShowOrderSummary] = useState(false);
  const [lineDiscountData, setLineDiscountData] = useState<OrderDataLine>();
  const [orderLineDiscountData, setOrderLineDiscountData] =
    useState<OrderDataSummary>();
  const [orderDiscountType, setOrderDiscountType] =
    useState<OrderDiscountLevel>();

  const [openReplaceProductDrawer, setOpenReplaceProductDrawer] = useState<{
    open: boolean;
    line?: POLine;
  }>({
    open: false,
    line: undefined,
  });
  const [openConfirmModal, setOpenConfirmModal] = useState<{
    open: boolean;
    heading: string;
    description: string;
  }>({
    open: false,
    heading: '',
    description: '',
  });
  const [openCheckoutSuccess, setOpenCheckoutSuccess] = useState<{
    open: boolean;
    message: string;
    description: string;
    orderId?: string;
  }>({
    open: false,
    message: '',
    description: '',
    orderId: '',
  });
  const [uomModalState, setUomModalState] = useState<{
    open: boolean;
    line?: POLine;
  }>({
    open: false,
    line: undefined,
  });
  const [openPricelistDrawer, setOpenPriceListDrawer] =
    useState<boolean>(false);

  const [showLocationModal, setShowLocationModal] = useState<boolean>(false);

  const {
    callCartAPI,
    cartAPIResponse,
    productsInCart,
    handleUpdate,
    cartSummaryAPIResponse: cartSummaryRes,
    onRemovePress,
    onLineDiscountRemove,
    onApplyDiscount,
    orderDiscount,
    onCartCheckout,
    checkoutApiResponse,
    onReplaceProduct,
    poFileId,
    confirmationLoading,
    onAskConfirmation,
    selectedPricelist,
    onSelectPricelist,
    onSaveDetails,
    savingDetailsLoader,
  } = useSellerHubCart({
    sellerWorkspaceId: workspaceId,
    customerId: customerId,
  });

  const [selectedLocation, setSelectedLocation] = useState<PoOrderShipping>({
    ...(cartAPIResponse?.data?.shippingAddress as PoOrderShipping),
  });

  /* ---------- existing effects ---------- */
  useEffect(() => {
    if (!workspaceId || !customerId) return;
    callCartAPI();
  }, [workspaceId, customerId]);

  useEffect(() => {
    if (cartSummaryRes.isSuccess && cartSummaryRes.data) {
      const summary = cartSummaryRes.data;
      setOrderSummary({
        skuCount: summary?.totalSKUCount,
        quantity: summary?.totalItemsCount,
        orderAmount: summary?.totalOrderValue,
        schemeSaving: summary?.totalDiscount,
        grossAmount: summary?.grossOrderNumber,
        tax: summary?.totalTax,
        orderValue: summary?.grossOrderValue,
      });
    }
  }, [cartSummaryRes]);

  const onReplacePress = (lineItem: POLine, type: ProductCardVariant) => {
    dispatch(
      updateExtraDetails({
        ...customerDetails,
        productVariantId: lineItem?.productVariantId,
        variantType: type,
        poFileId: lineItem?.poFileId,
        poFileLineId: lineItem?.poFileLineId,
        orderLineId: lineItem?.orderLineId,
        orderId: lineItem?.orderId?.toString(),
      })
    );
    setOpenReplaceProductDrawer({ open: true, line: lineItem });
  };

  const openUomModal = (line: POLine) => {
    setUomModalState({ open: true, line });
  };

  const closeUomModal = () => {
    setUomModalState({ open: false, line: undefined });
  };

  const onCloseReplace = () => {
    callCartAPI();
    dispatch(updateSearchKey(''));
    setOpenReplaceProductDrawer({ open: false, line: undefined });
  };

  const onAddOrderLevelDiscount = () => {
    if (orderSummary)
      setOrderLineDiscountData({
        total: orderSummary.grossAmount,
        discount: orderSummary.schemeSaving,
        totalWithTax: orderSummary.orderValue,
        tax: orderSummary.tax,
        lines: productsInCart.map((lineItem) => ({
          productVariantId: lineItem?.productVariantId,
          price: Number(lineItem?.unitPrice),
          newQty: Number(lineItem?.quantity),
          quantity: Number(lineItem?.quantity),
          title: lineItem.productVariant?.translations?.[0]?.name,
          orderId: lineItem?.orderId,
        })),
      });

    setOrderDiscountType('order');
    setShowOrderSummary(false);
    setShowDiscountModal(true);
  };

  const onChangeUom = (uom: UOM) => {
    const lineItem = uomModalState.line;
    if (lineItem) {
      handleUpdate(
        {
          ...lineItem,
          newQnty: Number(lineItem.quantity) * uom.packSize,
        },
        OrderProductUpdateType.QUANTITY
      );
    }
    closeUomModal();
  };

  useEffect(() => {
    if (checkoutApiResponse.isSuccess) {
      const orders = checkoutApiResponse.data.orders;
      setOpenConfirmModal({
        open: false,
        heading: '',
        description: '',
      });
      setOpenCheckoutSuccess({
        open: true,
        message: 'Checkout Successful',
        description: `Order with ${orderSummary?.skuCount} SKU’s has been placed!\nOrder Number: ${orders?.map((x) => x?.refOrderNumber).join(', ')}`,
        orderId: orders[0]?.orderId.toString(),
      });
    }
  }, [checkoutApiResponse]);

  const fetchLocation = () => {
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        setSelectedLocation((prev) => ({ ...prev, latitude, longitude }));
      },
      (err) => {
        console.log('Location Error: ', err);
      },
      { enableHighAccuracy: true }
    );
  };

  return (
    <>
      {selectedTab === 0 && (
        <div className="cart-products-view">
          <div className="cart-products-view--count-pricelist">
            <div className="cart-products-view--count-view">
              <CartProductIcon />
              <span className="cart-products-view--count-view-text font-semibold">
                {`${productsInCart.length} items`}
              </span>
            </div>

            <div className="cart-products-view--pricelist-content">
              <TouchableOpacity
                className="cart-products-view--pricelist-view"
                onPress={() => setOpenPriceListDrawer(true)}
              >
                <span className="cart-products-view--pricelist-view-text font-regular">
                  {selectedPricelist?.pricelistName
                    ? selectedPricelist?.pricelistName
                    : 'Select Pricelist'}
                </span>
                <ArrowDown />
              </TouchableOpacity>
              {selectedPricelist?.pricelistName && (
                <TouchableOpacity
                  onPress={() => dispatch(removeOrderPricelist())}
                >
                  <RemoveIcon color="#dd360c" />
                </TouchableOpacity>
              )}
            </div>
          </div>

          <div className="cart-products-view--wrapper">
            {isEmpty(productsInCart) ? (
              <EmptyStateView
                imageSrc={SVGS.NoProductIcon}
                message="No Products found"
              />
            ) : (
              <>
                {productsInCart.map((lineItem, index) => {
                  return (
                    <OrderLineCard
                      key={`${lineItem.productVariantId}-${index}`}
                      lineItem={lineItem}
                      onRemovePress={onRemovePress}
                      handleUpdate={handleUpdate}
                      onLineDiscountRemove={() =>
                        onLineDiscountRemove(lineItem)
                      }
                      showRemoveLine={true}
                      onAddingLineDiscount={(data, discountType) => {
                        setLineDiscountData(data);
                        setShowDiscountModal(true);
                        setShowOrderSummary(false);
                        setOrderDiscountType(discountType);
                      }}
                      onReplacePress={onReplacePress}
                      openUomModal={openUomModal}
                      isCart={true}
                    />
                  );
                })}
              </>
            )}
          </div>

          <OrderSummaryCard
            orderSummary={orderSummary as OrderSummary}
            title="Bill Summary"
          />
        </div>
      )}
      {selectedTab === 1 && (
        <CartOtherDetails
          onLocationClick={() => {
            fetchLocation();
            setShowLocationModal(true);
          }}
          location={selectedLocation}
          onSaveDetails={onSaveDetails}
          isLoading={savingDetailsLoader}
          isEditable={true}
        />
      )}

      {productsInCart.length > 0 && (
        <div className="cart-products-view--button-view-container">
          <div className="cart-details-bottom-container-view">
            {orderDiscount && (
              <>
                <span className="cart-details-bottom-container-discount font-medium">
                  <img src={SVGS.DiscountIcon} />
                  {`${getFormattedAmount(Number(orderDiscount))} Discount Applied`}
                </span>
                <div className="cart-details-bottom-container-border" />
              </>
            )}
            <TouchableOpacity onPress={onAddOrderLevelDiscount}>
              <span className="cart-details-bottom-container-text font-medium">
                {orderDiscount ? 'Edit Discount' : '+ Add Discount'}
              </span>
            </TouchableOpacity>
          </div>
          <div className="cart-products-view--button-view">
            <CommonButton
              text="Ask Confirmation"
              onPress={onAskConfirmation}
              spinnerColor={'white'}
              spinnerSize={20}
              loading={confirmationLoading}
              buttonStyle="confirmation-button-view"
            />
            <CommonButton
              text="Checkout"
              buttonStyle="checkout-button-view"
              onPress={() =>
                setOpenConfirmModal({
                  open: true,
                  heading: 'Confirmation',
                  description: `Total ${productsInCart.length} products will be checked out`,
                })
              }
              endIcon={<ArrowRight color="#ffffff" />}
            />
          </div>
        </div>
      )}

      <OrderDetailsModalGroup
        discount={{
          open: showDiscountModal,
          onClose: () => setShowDiscountModal(false),
          onApply: onApplyDiscount,
          data: lineDiscountData as OrderDataLine,
          orderDiscountType: orderDiscountType as OrderDiscountLevel,
          orderSummary: orderLineDiscountData,
          orderLevelDiscount: undefined,
          isOrderSummary: showOrderSummary,
        }}
        replaceProduct={{
          open: openReplaceProductDrawer.open,
          onClose: onCloseReplace,
          lineItems: productsInCart.map((line) => ({
            productVariantId: line.productVariantId,
            quantity: line.quantity ?? 0,
            productMOQ: line.MOQ,
          })),
          onReplaceProduct: (pv) => {
            if (openReplaceProductDrawer.line)
              onReplaceProduct(pv, openReplaceProductDrawer.line);
          },
        }}
        pricelist={{
          open: openPricelistDrawer,
          onClose: () => setOpenPriceListDrawer(false),
          onSelectPricelist: onSelectPricelist,
        }}
        comfirm={{
          ...openConfirmModal,
          onClose: () =>
            setOpenConfirmModal({
              open: false,
              heading: '',
              description: '',
            }),
          onConfirmPress: onCartCheckout,
          isLoading: checkoutApiResponse?.isLoading,
        }}
        success={{
          ...openCheckoutSuccess,
          onClose: () => {
            setOpenCheckoutSuccess({
              open: false,
              message: '',
              description: '',
            });
          },
          showShareButton: false,
          onMainTextPress: () => {
            navigate(
              `${SELLER_WEBAPP_ROUTES.ORDER_DETAILS}/${poFileId}?orderId=${openCheckoutSuccess?.orderId}`
            );
          },
        }}
        uom={{
          open: uomModalState.open,
          onClose: closeUomModal,
          onUomChange: onChangeUom,
          currentLine: uomModalState.line,
        }}
        location={{
          open: showLocationModal,
          onClose: () => setShowLocationModal(false),
          posCords: {
            latitude: selectedLocation.latitude || 0,
            longitude: selectedLocation.longitude || 0,
          },
          onLocationSelected: (location) =>
            setSelectedLocation((prev) => ({ ...prev, streetLine1: location })),
        }}
      />
    </>
  );
};
