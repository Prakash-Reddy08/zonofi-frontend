import React, { useMemo } from 'react';
import { ZoButton } from '@zonofi/zo-components';
import { getFormattedAmount } from '@zonofi/common';
import {
  getCartSummary,
  getCurrentChannel,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useCheckoutOrdersMutation,
  useLazyGetCartQuery,
} from '@zonofi/seller-rtk-store';

export const CampaignCreateOrderFooter: React.FC = () => {
  const orderSummary = useAppSelector(getCartSummary);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const currentChannel = useAppSelector(getCurrentChannel);

  const [getCartAPI, getCartAPIResponse] = useLazyGetCartQuery();
  const [checkoutOrderAPI, checkoutOrderAPIResponse] =
    useCheckoutOrdersMutation();

  const onCheckout = () => {
    getCartAPI({
      workspaceId: selectedPrincipal?.sellerId,
      params: {
        customerId: currentChannel?.customerId || '',
        sellerWorkspaceId: selectedPrincipal?.sellerId,
      },
    })
      ?.unwrap()
      ?.then((res) => {
        let poFileIds = res?.files?.map((i) => {
          return i?.id;
        });
        if (poFileIds && poFileIds?.length !== 0) {
          checkoutOrderAPI({
            customerId: currentChannel?.customerId || '',
            sellerWorkspaceId: selectedPrincipal?.sellerId,
            poFileIds: poFileIds,
          });
        }
      });
  };

  const isCheckingOut = useMemo(() => {
    return getCartAPIResponse?.isLoading || checkoutOrderAPIResponse?.isLoading;
  }, [getCartAPIResponse, checkoutOrderAPIResponse]);

  return (
    <div className="footer-container primary-font-regular">
      <div className="footerLeftContent">
        <div className="sku">
          <span className="title">SKUs</span>
          <span className="count">{orderSummary?.totalSKUCount}</span>
        </div>
        <div className="items">
          <span className="title">Items</span>
          <span className="count">{orderSummary?.totalItemsCount}</span>
        </div>
        <div className="hline">|</div>
        <div className="totalOrderValue">
          <span className="title">Total Order Value</span>
          <span className="value">
            {getFormattedAmount(orderSummary?.totalOrderValue)}
          </span>
        </div>
        <div className="minus">-</div>
        <div className="schemeSaving">
          <span className="title">Scheme Savings</span>
          <span className="value">
            {getFormattedAmount(orderSummary?.totalDiscount)}
            {/* <span className="discount primary-font-semibold">
              <COMMS_SVGS.AddIcon />
              Discount
            </span> */}
          </span>
        </div>
        <div className="plus">+</div>
        <div className="totalOrderValue">
          <span className="title">Tax</span>
          <span className="value">
            {getFormattedAmount(orderSummary?.totalTax)}
          </span>
        </div>
        <div className="equal">=</div>
        <div className="netOrderValue">
          <span className="title">Net Order Value</span>
          <span className="value">
            {getFormattedAmount(orderSummary?.grossOrderValue)}
            {/* <COMMS_SVGS.InfoIconValue /> */}
          </span>
        </div>
        <div className="hline">|</div>
      </div>
      <ZoButton
        onClick={onCheckout}
        type="submit"
        size="medium"
        variant="primary"
        label="Place Order"
        disabled={orderSummary?.totalSKUCount === 0}
        isLoading={isCheckingOut}
      />
    </div>
  );
};
