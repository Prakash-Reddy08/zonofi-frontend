import React, { useState } from 'react';
import { ZoButton, ZoInputText } from '@zonofi/zo-components';
import { getFormattedAmount } from '@zonofi/common';
import {
  DiscountType,
  cartSummary,
  useLazyGetCartQuery,
} from '@zonofi/seller-rtk-store';
import { COMMS_SVGS } from '../../../../assets';
import Popup from 'reactjs-popup';
import { CircularProgress, MenuItem, Select } from '@mui/material';
import { SHARED_SVGS } from '@zonofi/shared';
import { useChatActionCreateOrderFooter } from '../hooks/use-chat-action-create-order-footer';
import { SVGS } from '@zonofi/commerce-design-system';
import { FooterFocusedAction } from '../hooks/interface';

interface ChatActionCreateOrderFooterProps {
  orderSummary: cartSummary;
  onCheckout: () => void;
  isCheckingOut: boolean;
  footerRef: React.RefObject<HTMLDivElement>;
  applyDiscount: (discount: number, discountType: DiscountType) => void;
  applyingDiscount: boolean;
  cartAPIResponse: ReturnType<typeof useLazyGetCartQuery>[1];
  callCartAPI: (val: any) => void;
  triggerFooterKeyboardEvent: boolean;
  footerFocusedAction: FooterFocusedAction | null;
  setTriggerFooterKeyboardEvents: (val: boolean) => void;
  setFooterFocusedAction: (val: FooterFocusedAction | null) => void;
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
  triggerFooterKeyboardEvent,
  footerFocusedAction,
  setTriggerFooterKeyboardEvents,
  setFooterFocusedAction,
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
            <button
              onClick={() => {
                if (!poFileId) return;
                setAddPoNumber(true);
                setNewPoNumber(currentPoNumber);
              }}
              onKeyDown={(e) => {
                if ((e.shiftKey && e.key === 'Tab') || e.key === 'Tab') {
                  e.preventDefault();
                  e.currentTarget.blur();
                  if (!e.shiftKey && e.key === 'Tab') {
                    setFooterFocusedAction(FooterFocusedAction.DISCOUNT);
                  }
                }
                if (e.key === 'Enter') {
                  if (!poFileId) return;
                  setAddPoNumber(true);
                  setNewPoNumber(currentPoNumber);
                  e.currentTarget.blur();
                }
              }}
              ref={(node) => {
                if (
                  node &&
                  triggerFooterKeyboardEvent &&
                  footerFocusedAction === FooterFocusedAction.MODIFY_PO_NUMBER
                ) {
                  node?.focus();
                }
              }}
              autoFocus={
                triggerFooterKeyboardEvent &&
                footerFocusedAction === FooterFocusedAction.MODIFY_PO_NUMBER
              }
              className="po-number-wrapper-modify-btn primary-font-semibold"
            >
              Modify
            </button>
          </div>
        ) : (
          <div className="add-po-number-button-wrapper">
            <button
              className={`add-po-number-button-wrapper-btn primary-font-semibold ${
                !poFileId ? 'disabled' : ''
              }`}
              disabled={!poFileId}
              onClick={() => {
                if (!poFileId) return;
                setAddPoNumber(true);
              }}
              ref={(node) => {
                if (
                  node &&
                  triggerFooterKeyboardEvent &&
                  footerFocusedAction === FooterFocusedAction.ADD_PO_NUMBER
                ) {
                  node?.focus();
                }
              }}
              onKeyDown={(e) => {
                if ((e.shiftKey && e.key === 'Tab') || e.key === 'Tab') {
                  e.preventDefault();
                  e.currentTarget.blur();
                  if (!e.shiftKey && e.key === 'Tab') {
                    e.stopPropagation();
                    setFooterFocusedAction(FooterFocusedAction.DISCOUNT);
                  }
                }
                if (e.key === 'Enter') {
                  if (!poFileId) return;
                  setAddPoNumber(true);
                  setFooterFocusedAction(null);
                  e.currentTarget.blur();
                }
              }}
              autoFocus={
                triggerFooterKeyboardEvent &&
                footerFocusedAction === FooterFocusedAction.ADD_PO_NUMBER
              }
            >
              <img
                src={!poFileId ? SVGS.UpArrowGrey : SVGS.UpArrowWhite}
                alt=""
              />
              Add PO Number
            </button>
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
              <button
                ref={(node) => {
                  if (
                    node &&
                    triggerFooterKeyboardEvent &&
                    footerFocusedAction === FooterFocusedAction.DISCOUNT
                  ) {
                    node?.focus();
                  }
                }}
                onKeyDown={(e) => {
                  e.stopPropagation();
                  if (e.key === 'Enter') {
                    setIsPopupOpen(true);
                    setFooterFocusedAction(null);
                    e.currentTarget.blur();
                  }
                  if (e.key === 'Tab') {
                    e.currentTarget.blur();
                    setFooterFocusedAction(FooterFocusedAction.CHECKOUT);
                  }
                  if (e.shiftKey && e.key === 'Tab') {
                    e.preventDefault();
                    e.currentTarget.blur();
                    if (currentPoNumber) {
                      setFooterFocusedAction(
                        FooterFocusedAction.MODIFY_PO_NUMBER
                      );
                    } else {
                      setFooterFocusedAction(FooterFocusedAction.ADD_PO_NUMBER);
                    }
                  }
                }}
                className="discount-wrapper-btn"
              >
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
                        Order Level Discount: Please enter and apply the
                        discount percentage below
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
                        onKeyDown={(e) => {
                          e.stopPropagation();
                          if (e.key === 'Escape') {
                            onPopupClose();
                            setFooterFocusedAction(
                              FooterFocusedAction.DISCOUNT
                            );
                          }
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
                            border: '1px solid #32a7e8',
                            boxShadow: '0 0 4px #a7d9f5',
                          },
                          '&:hover .MuiOutlinedInput-notchedOutline': {
                            border: 'none',
                          },
                        }}
                        autoFocus={true}
                      >
                        <MenuItem value="percent">%</MenuItem>
                        <MenuItem value="direct">₹</MenuItem>
                      </Select>
                      <input
                        type="number"
                        className="chat-action-create-order-discount-popup-input"
                        value={Number(discountInputValue).toString()}
                        ref={(node) => {
                          if (node && triggerFooterKeyboardEvent) {
                            node.focus();
                          }
                        }}
                        onChange={(e) => {
                          if (
                            (Number(e.target.value) > -1 &&
                              Number(e.target.value) < 101) ||
                            discountType === 'direct'
                          ) {
                            setDiscountInputVaue(Number(e.target.value));
                          }
                        }}
                        onKeyDown={(e) => {
                          e.stopPropagation();
                          if (e.key === 'Escape') {
                            onPopupClose();
                            setFooterFocusedAction(
                              FooterFocusedAction.DISCOUNT
                            );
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
                        onKeyDown={(e) => {
                          e.stopPropagation();
                          if (e.key === 'Enter') {
                            if (discountInputValue) {
                              applyDiscount(discountInputValue, discountType);
                              onPopupClose();
                              setFooterFocusedAction(
                                FooterFocusedAction.DISCOUNT
                              );
                            }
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
              </button>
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
          onKeyDown={(e) => {
            e.stopPropagation();
            if (e.key === 'Enter') {
              onCheckout();
              setFooterFocusedAction(null);
              setTriggerFooterKeyboardEvents(false);
            }
            if (e.shiftKey && e.key === 'Tab') {
              e.preventDefault();
              setFooterFocusedAction(FooterFocusedAction.DISCOUNT);
            }
          }}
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
            <input
              onBlur={() => {}}
              name="poNumber"
              onChange={(e) => setNewPoNumber(e.target.value)}
              value={newPoNumber}
              placeholder={'Enter PO Number'}
              className={'add-po-number-wrapper-right-input'}
              autoFocus={true}
              onKeyDown={(e) => {
                e.stopPropagation();
                if (e.shiftKey && e.key === 'Tab') {
                  e.preventDefault();
                }
                if (e.key === 'Escape') {
                  setAddPoNumber(false);
                  if (currentPoNumber) {
                    setFooterFocusedAction(
                      FooterFocusedAction.MODIFY_PO_NUMBER
                    );
                  } else {
                    setFooterFocusedAction(FooterFocusedAction.ADD_PO_NUMBER);
                  }
                }
              }}
            />
            <button
              className="add-po-number-wrapper-right-save"
              onClick={() => {
                handleUpdatePONumber(newPoNumber);
              }}
              onKeyDown={(e) => {
                e.stopPropagation();
                if (e.shiftKey && e.key === 'Tab') {
                  e.preventDefault();
                }
                if (e.key === 'Enter') {
                  handleUpdatePONumber(newPoNumber);
                  if (currentPoNumber) {
                    setFooterFocusedAction(
                      FooterFocusedAction.MODIFY_PO_NUMBER
                    );
                  } else {
                    setFooterFocusedAction(FooterFocusedAction.ADD_PO_NUMBER);
                  }
                }
                if (e.key === 'Escape') {
                  setAddPoNumber(false);
                  if (currentPoNumber) {
                    setFooterFocusedAction(
                      FooterFocusedAction.MODIFY_PO_NUMBER
                    );
                  } else {
                    setFooterFocusedAction(FooterFocusedAction.ADD_PO_NUMBER);
                  }
                }
              }}
            >
              {updatePOFileAPIResponse.isLoading ? (
                <CircularProgress size={20} />
              ) : (
                'Save'
              )}
            </button>
            <button
              className="add-po-number-wrapper-right-cancel"
              onClick={() => {
                setAddPoNumber(false);
              }}
              onKeyDown={(e) => {
                e.stopPropagation();
                if (e.shiftKey && e.key === 'Tab') {
                  e.preventDefault();
                }
                if (e.key === 'Escape' || e.key === 'Enter') {
                  e.preventDefault();
                  setAddPoNumber(false);
                  if (currentPoNumber) {
                    setFooterFocusedAction(
                      FooterFocusedAction.MODIFY_PO_NUMBER
                    );
                  } else {
                    setFooterFocusedAction(FooterFocusedAction.ADD_PO_NUMBER);
                  }
                }
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
