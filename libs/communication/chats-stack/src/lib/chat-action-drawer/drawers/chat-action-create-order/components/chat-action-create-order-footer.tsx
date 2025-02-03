import React from 'react';
import { ZoButton } from '@zonofi/zo-components';
import { getFormattedAmount } from '@zonofi/common';
import { cartSummary } from '@zonofi/seller-rtk-store';
import { COMMS_SVGS } from '../../../../assets';

interface ChatActionCreateOrderFooterProps {
  orderSummary: cartSummary;
  onCheckout: () => void;
  isCheckingOut: boolean;
  footerRef: React.RefObject<HTMLDivElement>;
}

export const ChatActionCreateOrderFooter: React.FC<
  ChatActionCreateOrderFooterProps
> = ({ orderSummary, onCheckout, isCheckingOut, footerRef }) => {
  return (
    <div className="footer-container primary-font-regular" ref={footerRef}>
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
        endIcon={
          orderSummary?.totalSKUCount === 0 ? (
            <COMMS_SVGS.RightArrowBlack />
          ) : (
            <COMMS_SVGS.Rightarrow />
          )
        }
        type="submit"
        variant="primary"
        label="Checkout"
        disabled={orderSummary?.totalSKUCount === 0}
        isLoading={isCheckingOut}
      />
    </div>
  );
};
