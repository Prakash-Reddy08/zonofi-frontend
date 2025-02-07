import React, { useState } from 'react';
import { ZoButton, ZoInputText } from '@zonofi/zo-components';
import { getFormattedAmount } from '@zonofi/common';
import {
  DiscountType,
  cartSummary,
  useLazyGetCartQuery,
} from '@zonofi/seller-rtk-store';
import { COMMS_SVGS } from '../../../../assets';
import { OrderLevelDiscount } from '@zonofi/seller-design-system';
import Popup from 'reactjs-popup';
import { MenuItem, Select } from '@mui/material';
import { TailSpin } from 'react-loader-spinner';
import { SHARED_SVGS } from '@zonofi/shared';
import { useChatActionCreateOrderFooter } from '../hooks/use-chat-action-create-order-footer';
import { SVGS } from '@zonofi/commerce-design-system';

interface ChatActionCreateOrderFooterProps {
  orderSummary: cartSummary;
  onCheckout: () => void;
  isCheckingOut: boolean;
  footerRef: React.RefObject<HTMLDivElement>;
  applyDiscount: (discount: number, discountType: DiscountType) => void;
  applyingDiscount: boolean;
  cartAPIResponse: ReturnType<typeof useLazyGetCartQuery>[1];
  callCartAPI: (val: any) => void;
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
  cartAPIResponse,
  callCartAPI,
}) => {
  const {
    discountInputValue,
    setDiscountInputVaue,
    discountType,
    setDiscountType,
    isPopupOpen,
    setIsPopupOpen,
    addPoNumber,
    setAddPoNumber,
    newPoNumber,
    setNewPoNumber,
    handleUpdatePONumber,
    currentPoNumber,
    updatePOFileAPIResponse,
    poFileId,
    onPopupClose,
    popupRef,
  } = useChatActionCreateOrderFooter({ cartAPIResponse, callCartAPI });

  return (
    <div className="footer-container primary-font-regular" ref={footerRef}>
      {!addPoNumber &&
        (currentPoNumber ? (
          <div className="po-number-wrapper primary-font-regular">
            PO Number:<span>{currentPoNumber}</span>
            <span
              onClick={() => {
                if (!poFileId) return;
                setAddPoNumber(true);
                setNewPoNumber(currentPoNumber);
              }}
              className="po-number-wrapper-modify-btn primary-font-semibold"
            >
              Modify
            </span>
          </div>
        ) : (
          <div className="add-po-number-button-wrapper">
            <div
              className={`add-po-number-button-wrapper-btn primary-font-semibold ${
                !poFileId ? 'disabled' : ''
              }`}
              onClick={() => {
                if (!poFileId) return;
                setAddPoNumber(true);
              }}
            >
              <img
                src={!poFileId ? SVGS.UpArrowGrey : SVGS.UpArrowWhite}
                alt=""
              />
              Add PO Number
            </div>
          </div>
        ))}
      <div className="footer-container-order-details-actions">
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
            <span className="title">Savings</span>
            <span className="value">
              {getFormattedAmount(orderSummary?.totalDiscount)}
              <Popup
                open={isPopupOpen}
                closeOnDocumentClick={true}
                trigger={
                  <span
                    className={`discount ${
                      orderSummary?.totalSKUCount === 0
                        ? 'discount-disabled'
                        : ''
                    } primary-font-semibold`}
                    onClick={(e) => {
                      setIsPopupOpen(true); // Open the popup manually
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
                onClose={() => setIsPopupOpen(false)}
                ref={popupRef}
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
                    <div onClick={onPopupClose}>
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
                          onPopupClose();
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
      {addPoNumber && (
        <div className="add-po-number-wrapper">
          <div className="add-po-number-wrapper-left">PO Number</div>
          <div className="add-po-number-wrapper-right">
            <ZoInputText
              onBlur={() => {}}
              name="poNumber"
              inputFieldProps={{
                type: 'number',
                onChange: (e) => setNewPoNumber(e.target.value),
                value: newPoNumber,
                onBlur: () => {},
                placeholder: 'Enter PO Number',
                className: 'add-po-number-wrapper-right-input',
              }}
            />
            <ZoButton
              label={'Save'}
              isLoading={updatePOFileAPIResponse?.isLoading}
              className="add-po-number-wrapper-right-save"
              onClick={() => {
                handleUpdatePONumber(newPoNumber);
              }}
            />
            <ZoButton
              label={'Cancel'}
              variant="secondary"
              className="add-po-number-wrapper-right-cancel"
              onClick={() => {
                setAddPoNumber(false);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};
