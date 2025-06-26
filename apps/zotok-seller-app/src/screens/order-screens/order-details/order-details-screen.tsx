import React from 'react';
import './order-details-screen.scss';
import {
  ScreenWrapper,
  SVGS,
  View,
  Text,
  OrderStatusBadge,
  OrderInfoCard,
  ProductLineCard,
  CommonButton,
  useOrderDetailsInfo,
  useOrderDetailsApi,
} from '@zonofi/zotok-app';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import {
  getScreenOrientation,
  PoOrderDetailsResponse,
  ScreenOrientationType,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { isEmpty } from 'lodash';

export const OrderDetailsScreen: React.FC = () => {
  const navigate = useNavigate();
  const { orderId } = useParams();
  const { state } = useLocation();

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
    acceptOrderApiResponse,
    onAcceptDraftOrder,
  } = useOrderDetailsApi({ orderId });

  const { orderRelatedInfo } = useOrderDetailsInfo(
    poDetailsData as PoOrderDetailsResponse
  );

  return (
    <ScreenWrapper
      headerProps={{
        title: 'Order Details',
        onLeftPress: () => navigate(-1),
        leftIcon: SVGS.BackArrow,
      }}
    >
      <View
        className={
          screenOrientation === ScreenOrientationType.PORTRAIT
            ? 'order-details-container'
            : undefined
        }
      >
        <View className="order-details-summary-card">
          {poDetailsData?.orderState && (
            <OrderStatusBadge status={poDetailsData?.orderState ?? ''} />
          )}
          <Text className="order-details-summary-card-heading font-semibold">
            {`Order from ${poDetailsData?.customerFirmName ?? 'N/A'}`}
          </Text>

          {orderRelatedInfo.map((item) => (
            <OrderInfoCard
              key={item.id}
              icon={item.icon}
              title={item.title}
              value={item.value}
            />
          ))}
        </View>

        {!isEmpty(poDetailsData?.lines) && (
          <View className="order-details-product-card">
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
                  orderStatus={state?.orderStatus}
                />
              ))}
            </View>
          </View>
        )}
      </View>

      <View className={`order-details-button-view ${state?.orderStatus}`}>
        {state?.orderStatus === 'submitted' && (
          <>
            <CommonButton
              text="Cancel Order"
              buttonStyle="cancel-button-view"
              onPress={onCancelOrder}
              spinnerColor={'white'}
              spinnerStyle="cancel-button-view-spinner"
              loading={cancelOrderRes.isLoading}
              spinnerSize={20}
            />
            <CommonButton
              text="Accept Order"
              buttonStyle="accept-button-view"
              onPress={onAcceptOrder}
              icon={SVGS.ArrowRightWhite}
              spinnerStyle="accept-button-view-spinner"
              spinnerColor={'white'}
              spinnerSize={20}
              loading={approvePoResponse.isLoading}
            />
          </>
        )}

        {state?.orderStatus === 'draft' && (
          <CommonButton
            text="Accept Order"
            buttonStyle="accept-button-view"
            onPress={onAcceptDraftOrder}
            icon={SVGS.ArrowRightWhite}
            spinnerStyle="accept-button-view-spinner"
            spinnerColor={'white'}
            spinnerSize={20}
            loading={acceptOrderApiResponse.isLoading}
          />
        )}
      </View>
    </ScreenWrapper>
  );
};
