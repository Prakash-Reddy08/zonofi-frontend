import React, { useState } from 'react';
import { ZoButton } from '@zonofi/zo-components';
import { getFormattedAmount } from '@zonofi/common';
import { DiscountType, cartSummary } from '@zonofi/seller-rtk-store';
import { COMMS_SVGS } from '../../../../assets';
import { OrderLevelDiscount } from '@zonofi/seller-design-system';
import Popup from 'reactjs-popup';
import { MenuItem, Select } from '@mui/material';
import { TailSpin } from 'react-loader-spinner';
import { SHARED_SVGS } from '@zonofi/shared';

interface ChatActionCreateOrderFooterProps {
  orderSummary: cartSummary;
  onCheckout: () => void;
  isCheckingOut: boolean;
  footerRef: React.RefObject<HTMLDivElement>;
  applyDiscount: (discount: number, discountType: DiscountType) => void;
  applyingDiscount: boolean;
}

export const ChatActionCreateOrderFooter: React.FC<
  ChatActionCreateOrderFooterProps
> = ({
  orderSummary,
  onCheckout,
  isCheckingOut,
  footerRef,
  applyDiscount,
  applyingDiscount,
}) => {
  const [discountInputValue, setDiscountInputVaue] = useState<number>();
  const [discountType, setDiscountType] = useState<'percent' | 'direct'>(
    'percent'
  );
  const [isPopupOpen, setIsPopupOpen] = useState(false);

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
            <Popup
              open={isPopupOpen}
              closeOnDocumentClick={false}
              trigger={
                <span
                  className={`discount ${
                    orderSummary?.totalSKUCount === 0 ? 'discount-disabled' : ''
                  } primary-font-semibold`}
                  onClick={(e) => {
                    setIsPopupOpen(!isPopupOpen); // Open the popup manually
                  }}
                >
                  <COMMS_SVGS.AddIcon />
                  Discount
                </span>
              }
              position="top center"
              on="click"
              arrow={false}
              contentStyle={{
                borderRadius: '10px',
                // boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.2)',
                boxShadow: '-1px 2px 8px 5px #00000066',
              }}
            >
              <div
                className="chat-action-create-order-discount-popup primary-font-regular"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="chat-action-create-order-discount-popup-header">
                  <span className="chat-action-create-order-discount-popup-title">
                    Order Level Discount: Please enter and apply the discount
                    percentage below
                  </span>
                  <div onClick={() => setIsPopupOpen(!isPopupOpen)}>
                    <img src={SHARED_SVGS.CrossIcon} />
                  </div>
                </div>
                <div className="chat-action-create-order-discount-popup-input-container">
                  <Select
                    value={discountType}
                    label="Discount Type"
                    onChange={(e) => {
                      e.stopPropagation();
                      //@ts-ignore
                      setDiscountType(e.target.value);
                    }}
                    sx={{
                      backgroundColor: 'white',
                      height: 36,
                      paddingTop: '8px',
                      paddingBottom: '8px',
                      border: 'none',
                      borderRadius: 0,
                      borderTopLeftRadius: 4,
                      borderBottomLeftRadius: 4,
                      '& .MuiOutlinedInput-notchedOutline': {
                        border: 'none',
                      },
                      '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                        border: 'none',
                      },
                      '&:hover .MuiOutlinedInput-notchedOutline': {
                        border: 'none',
                      },
                    }}
                  >
                    <MenuItem value="percent">%</MenuItem>
                    <MenuItem value="direct">₹</MenuItem>
                  </Select>
                  <input
                    type="number"
                    className="chat-action-create-order-discount-popup-input"
                    value={Number(discountInputValue).toString()}
                    onChange={(e) => {
                      if (
                        (Number(e.target.value) > -1 &&
                          Number(e.target.value) < 101) ||
                        discountType === 'direct'
                      ) {
                        setDiscountInputVaue(Number(e.target.value));
                      }
                    }}
                  />

                  <ZoButton
                    onClick={() => {
                      if (discountInputValue) {
                        applyDiscount(discountInputValue, discountType);
                      }
                    }}
                    type="button"
                    variant="primary"
                    size="small"
                    label="Apply"
                    disabled={!discountInputValue || applyingDiscount}
                    isLoading={applyingDiscount}
                    className="primary-font-semibold chat-action-create-order-discount-popup-btn"
                  />
                </div>
              </div>
            </Popup>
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
