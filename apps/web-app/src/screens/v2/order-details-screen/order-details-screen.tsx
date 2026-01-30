import React from 'react';
import { useOrderDetailsScreen } from './hooks/useOrderDetailsScreen';
import { LoadingSpinner, SVGS } from '@zonofi/zono-money-design-system';
import {
  MoqErrorSnackBar,
  onClickBackToWhatsapp,
  OrderDetailsEmptyCart,
  OrderDetailsList,
  OrderDetailsOtherTab,
  OrderDetailsSummary,
  OrderStatusTag,
} from '@zonofi/zono-money-whatsapp-stack';
import './order-details-screen.scss';
import { useLocation } from 'react-router-dom';
import {
  getCustomerInvite,
  getIsSimulation,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { Button } from '@mui/material';
import { sendWAEventToParent } from '@zonofi/zono-money-helpers';

export const OrderDetailsScreenV2: React.FC = () => {
  const location = useLocation();
  const isCart = location.pathname?.includes('cart');
  const isSimulation = useAppSelector(getIsSimulation);
  const inviteDetails = useAppSelector(getCustomerInvite);

  const { seller, inviteId, waConfig, buyer } = inviteDetails;
  const {
    orderDetails,
    onChangeQuantity,
    onIncrement,
    onDecrement,
    onDelete,
    onConfirm,
    onAddMore,
    isLoading,
    isSubmitting,
    fetchOrderResponse,
    fetchPoFileResponse,
    getPoDetailsWithIdAPIResponse,
    showImage,
    showPrice,
    showOrderEdit,
    cartAPIResponse,
    error,
    onBackBtnClick,
    moqError,
    hideGoBack,
    primaryActionBtnText,
    selectedSection,
    setSelectedSection,
    formatShippingAddress,
    showCancelBtn,
    onCancelOrder,
    showFooter,
    openDrawer,
    isGettingConfig,
  } = useOrderDetailsScreen();

  if (error?.show) {
    return (
      <div className="order-details-screen-v2-error-screen font-primary">
        <span>{error?.msg}</span>
      </div>
    );
  }

  if (
    orderDetails?.lines?.length === 0 &&
    (fetchOrderResponse?.isSuccess ||
      fetchPoFileResponse?.isSuccess ||
      getPoDetailsWithIdAPIResponse?.isSuccess ||
      cartAPIResponse?.isSuccess)
  ) {
    return <OrderDetailsEmptyCart />;
  }

  return (
    <div className="order-details-screen-v2 font-primary">
      <div className="order-details-header">
        {!isLoading && (
          <>
            <div className="order-details-header-title">
              {isCart && !hideGoBack && (
                <img
                  src={SVGS.LeftArrowBlack}
                  alt=""
                  onClick={onBackBtnClick}
                />
              )}

              {!isCart && !isSimulation && (
                <div
                  className="catalog-header-seller-logo-container"
                  onClick={openDrawer}
                >
                  {seller?.profileImg ? (
                    <img
                      src={seller?.profileImg}
                      className="catalog-header-seller-logo-container-img"
                    />
                  ) : (
                    <img src={SVGS.UserProfileIcon} />
                  )}
                </div>
              )}

              <span className=" font-primary-semibold">
                {isCart ? 'Cart' : 'Order Details'}
              </span>
              <div>
                <OrderStatusTag status={orderDetails?.status} />
              </div>
            </div>
            {showOrderEdit && (
              <div
                className="order-details-header-add-more font-primary-semibold"
                onClick={onAddMore}
              >
                Add More <img src={SVGS.PlusIconBlue} />
              </div>
            )}
          </>
        )}
      </div>

      {isLoading ||
        (isGettingConfig && (
          <div className="order-details-loading">
            <LoadingSpinner />
          </div>
        ))}

      {!isLoading && !isGettingConfig && (
        <div className="order-details-body">
          <div className="order-details-sections">
            <span
              className={`order-details-sections-item font-primary-medium ${
                selectedSection === 0 ? 'selected-section' : ''
              }`}
              onClick={() => {
                if (selectedSection !== 0) {
                  setSelectedSection(0);
                }
              }}
            >
              Items
            </span>
            <span
              className={`order-details-sections-item font-primary-medium ${
                selectedSection === 1 ? 'selected-section' : ''
              }`}
              onClick={() => {
                if (selectedSection !== 1) {
                  setSelectedSection(1);
                }
              }}
            >
              Other Details
            </span>
          </div>
          {selectedSection === 0 && (
            <>
              <div className="order-details-line-items-container">
                <div className="order-details-line-items-header font-primary-semibold">
                  <img src={SVGS.CartBox} />
                  <span>
                    {orderDetails?.lines?.length < 10
                      ? orderDetails?.lines?.length.toString().padStart(2, '0')
                      : orderDetails?.lines?.length}{' '}
                    items
                  </span>
                </div>
                <div className="order-details-line-items">
                  <OrderDetailsList
                    orderDetails={orderDetails}
                    onDecrement={onDecrement}
                    onDelete={onDelete}
                    onIncrement={onIncrement}
                    onChangeQuantity={onChangeQuantity}
                    showImage={showImage}
                    showPrice={showPrice}
                    showOrderEdit={showOrderEdit}
                    isCart={isCart}
                  />
                </div>
              </div>
              <OrderDetailsSummary
                orderDetails={orderDetails}
                showOrderEdit={showOrderEdit}
                showPrice={showPrice}
              />
              {isSimulation && !showOrderEdit && (
                <button
                  className="backto_whatsapp font-primary-semibold"
                  onClick={() =>
                    onClickBackToWhatsapp({
                      isSimulation: isSimulation,
                      sendEventToParent: () => {
                        sendWAEventToParent({ orderSuccessful: true });
                      },
                    })
                  }
                >
                  Back to WhatsApp
                </button>
              )}
              {moqError.isError && (
                <div className="order-details-moq-error-container">
                  <MoqErrorSnackBar number={moqError.quantity} />
                </div>
              )}
            </>
          )}
          {selectedSection === 1 && (
            <OrderDetailsOtherTab
              orderDetails={orderDetails}
              formatShippingAddress={formatShippingAddress}
            />
          )}
        </div>
      )}

      {!isLoading && showFooter && (
        <div className="order-details-footer">
          {!isSimulation && (
            <span className="order-details-footer-warning">
              Estimate for your requirement will be available after the
              confirmation!
            </span>
          )}
          <div className="order-details-footer-actions">
            {showCancelBtn && (
              <div
                className="order-details-footer-actions-btn cancel font-primary-semibold"
                onClick={onCancelOrder}
              >
                Cancel
              </div>
            )}
            <div
              className="order-details-footer-actions-btn primary  font-primary-semibold"
              onClick={isSubmitting ? () => {} : onConfirm}
            >
              <span>
                {isSubmitting ? 'Please wait...' : primaryActionBtnText}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
