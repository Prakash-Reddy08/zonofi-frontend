/* eslint-disable prefer-const */
import React, { useMemo } from 'react';
import './field-ops-cart.scss';
import { ScreenWrapper } from '../layout';
import {
  Avatar,
  CartSyncAndCheckout,
  FIELD_OPS_ROUTES,
  NetworkStatus,
  SVGS,
} from '@zonofi/seller-hub';
import {
  CustomerCart,
  ErrorVariants,
  Line,
  addBulkItemsToCart,
  clearCartByCustomer,
  dispatch,
  getAllCustomersCart,
  getWorkspaceId,
  showToast,
  updateExtraDetails,
  useAddItemToActiveOrderMutation,
  useAppSelector,
  useCheckoutOrdersMutation,
} from '@zonofi/zono-money-store';
import { useNavigate } from 'react-router-dom';
import { ReactComponent as CartIcon } from '@zonofi/svg-icons/cart.svg';
import { ReactComponent as ArrowRightIcon } from '@zonofi/svg-icons/arrow_right.svg';
import { getFormattedAmount } from '@zonofi/common';

export const FieldOpsCart: React.FC = () => {
  const navigate = useNavigate();
  const carts = useAppSelector(getAllCustomersCart);
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);

  const [addItemToActiveOrderAPI, addItemToActiveOrderAPIResponse] =
    useAddItemToActiveOrderMutation();
  const [cartCheckoutAPI, cartCheckoutAPIResponse] =
    useCheckoutOrdersMutation();

  const onCardClick = (customerId: string, customerName: string) => {
    dispatch(
      updateExtraDetails({
        customerId,
        customerName,
      })
    );
    navigate(FIELD_OPS_ROUTES.OFFLINE_CART.replace(':customerId', customerId));
  };

  const getSyncStatus = (cartData: CustomerCart) => {
    return cartData?.lines?.every((i) => i?.id);
  };

  const isSynced = useMemo(() => {
    return Object.entries(carts)?.every(([_, cartData]) => {
      return getSyncStatus(cartData);
    });
  }, [carts]);

  const onClickSync = () => {
    const bulkSync = Object.entries(carts)
      ?.map(([customerId, cartData]) => {
        let lines: Line[] =
          cartData?.lines?.map((i) => {
            return {
              operator: 'add',
              productVariantId: i?.productVariantId,
              quantity: i?.quantity || 1,
            };
          }) || [];
        if (lines && lines?.length > 0) {
          return addItemToActiveOrderAPI({
            customerId: customerId || '',
            sellerWorkspaceId: sellerWorkspaceId,
            lines: lines,
          });
        }
        return null;
      })
      .filter(Boolean);

    Promise.all(bulkSync)
      .then((syncRes) => {
        // updating cart
        syncRes?.forEach((res) => {
          if ('data' in res) {
            let orderInfo = res?.data?.orders?.[0];
            dispatch(
              addBulkItemsToCart({
                customerId: res?.data?.orders[0]?.inviteId || '',
                orderAmount: Number(orderInfo?.suggestedValueWithTax),
                tax: Number(orderInfo?.taxAmount),
                poFileId: orderInfo?.pofileId,
                lines: orderInfo?.orderLine,
              })
            );
          }
        });

        // confirming all carts synced
        dispatch(
          showToast({
            message: 'All Carts Synced Successfully',
            type: ErrorVariants.SUCCESS,
            canDisplay: true,
            responseStatus: 'Success',
          })
        );
      })
      .catch((err) => {
        dispatch(
          showToast({
            message: `Error syncing carts : ${JSON.stringify(err)}`,
            type: ErrorVariants.DANGER,
            canDisplay: true,
            responseStatus: 'Error',
          })
        );
      });
  };

  const onClickCheckout = () => {
    const bulkCheckout = Object.entries(carts)
      ?.map(([customerId, cartData]) => {
        if (cartData?.poFileId) {
          return cartCheckoutAPI({
            customerId: customerId || '',
            sellerWorkspaceId: sellerWorkspaceId,
            poFileIds: [cartData?.poFileId],
          });
        }
        return null;
      })
      .filter(Boolean);

    Promise.all(bulkCheckout)
      .then((checkoutRes) => {
        checkoutRes?.forEach((res) => {
          if ('data' in res) {
            const customerId = res?.data?.orders?.[0]?.inviteId;
            if (customerId) {
              dispatch(clearCartByCustomer(customerId));
            }
          }
        });
        dispatch(
          showToast({
            message: 'All Carts Checked out Successfully',
            type: ErrorVariants.SUCCESS,
            canDisplay: true,
            responseStatus: 'Success',
          })
        );
        navigate(FIELD_OPS_ROUTES.CUSTOMER_LIST);
      })
      .catch((err) => {
        dispatch(
          showToast({
            message: `Error checking out carts : ${JSON.stringify(err)}`,
            type: ErrorVariants.DANGER,
            canDisplay: true,
            responseStatus: 'Error',
          })
        );
      });
  };

  console.log('carts: , isSynced : ', carts, isSynced);

  return (
    <ScreenWrapper
      headerProps={{
        title: 'Sync or Check out Pending Cart(s)',
        leftIcon: {
          onPress: () => {
            navigate(-1);
          },
        },
        rightIcons: [
          {
            icon: <NetworkStatus />,
            allowCustomStyle: true,
          },
        ],
      }}
      disableScroll
    >
      <div className="field-ops-cart">
        {!carts && (
          <div>
            <img src={SVGS.EmptyCart} />
          </div>
        )}
        {carts &&
          Object?.keys(carts)?.map((customerId, idx) => {
            let details = carts[customerId];
            let orderAmount =
              details?.lines?.reduce((acc, i) => {
                return acc + Number(i?.unitPrice) * (i?.quantity || 1);
              }, 0) || 0;
            return (
              <div
                className="field-ops-cart-customer-card"
                onClick={() =>
                  onCardClick(customerId, details?.customerName ?? '')
                }
              >
                <div className="field-ops-cart-customer-card-section-1">
                  <Avatar
                    profileUrl=""
                    id={customerId}
                    size={36}
                    style={{ marginRight: '12px' }}
                    icon={<CartIcon />}
                    iconBgColor="#E5EFFF"
                  />
                  <div className="field-ops-cart-customer-card-section-1-info">
                    <span className="font-semibold">
                      {details?.customerName}
                    </span>
                    <span className="field-ops-cart-customer-card-section-1-info-orderId font-medium">
                      #{details?.orderId || '-'}
                    </span>
                  </div>
                  <ArrowRightIcon color="#8C8C8C" width={16} />
                </div>
                <div className="field-ops-cart-customer-card-divider" />
                <div className="field-ops-cart-customer-card-section-2 font-semibold">
                  <div className="field-ops-cart-customer-card-section-2-item gap">
                    <div className="field-ops-cart-customer-card-section-2-item-header">
                      Status
                    </div>
                    <div className="field-ops-cart-customer-card-section-2-item-content status">
                      {details?.lines?.every((i) => i?.id)
                        ? 'Synced'
                        : 'Not Synced'}
                    </div>
                  </div>
                  <div className="field-ops-cart-customer-card-section-2-item">
                    <div className="field-ops-cart-customer-card-section-2-item-header">
                      SKU Count
                    </div>
                    <div className="field-ops-cart-customer-card-section-2-item-content">
                      {details?.lines?.length}
                    </div>
                  </div>
                  <div className="field-ops-cart-customer-card-section-2-item">
                    <div className="field-ops-cart-customer-card-section-2-item-header">
                      Order Amount
                    </div>
                    <div className="field-ops-cart-customer-card-section-2-item-content">
                      {getFormattedAmount(orderAmount)}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
      </div>
      <CartSyncAndCheckout
        isSynced={isSynced}
        onClickSync={onClickSync}
        onClickCheckout={onClickCheckout}
        addItemToActiveOrderAPIResponse={addItemToActiveOrderAPIResponse}
        cartCheckoutAPIResponse={cartCheckoutAPIResponse}
      />
    </ScreenWrapper>
  );
};
