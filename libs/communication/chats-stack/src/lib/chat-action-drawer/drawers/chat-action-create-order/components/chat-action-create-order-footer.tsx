import React from 'react';
import { ZoButton } from '@zonofi/zo-components';
import {
  getCurrencySign,
  getFormattedAmount,
  toMinorCurrency,
} from '@zonofi/common';
import {
  DiscountType,
  cartSummary,
  dispatch,
  updateCurrentTooltipIndex,
  useLazyGetCartQuery,
} from '@zonofi/seller-rtk-store';
import { COMMS_SVGS } from '../../../../assets';
import { CircularProgress } from '@mui/material';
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
  onCancel: () => void;
  isCancellingOrder: boolean;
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
  onCancel,
  isCancellingOrder,
}) => {
  const {
    isJtbdTourActive,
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
    orderStatus,
    isDraftOrder,
    handleNotifyToBuyer,
  } = useChatActionCreateOrderFooter({
    cartAPIResponse,
    callCartAPI,
    setFooterFocusedAction,
  });
  const discountButtonRef = React.useRef<any>(null);
  React.useEffect(() => {
    if (!isPopupOpen) return () => {};

    const handleOutsideClick = (event: MouseEvent) => {
      const target = event.target as Node;

      if (
        popupRef.current &&
        discountButtonRef.current &&
        !popupRef.current.contains(target) &&
        !discountButtonRef.current.contains(target)
      ) {
        setIsPopupOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [isPopupOpen, setIsPopupOpen, popupRef]);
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
                  } else {
                    const element = document.getElementById(
                      'notebook-table-wrapper'
                    );
                    if (element) {
                      element.focus();
                    }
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
                  } else {
                    const element = document.getElementById(
                      'notebook-table-wrapper'
                    );
                    if (element) {
                      element.focus();
                    }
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
          {/* <div className="items">
            <span className="title">Items</span>
            <span className="count">{orderSummary?.totalItemsCount}</span>
          </div> */}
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
              <div className="discount-wrapper">
                <button
                  ref={(button) => {
                    discountButtonRef.current = button;
                    if (
                      button &&
                      footerFocusedAction === FooterFocusedAction.DISCOUNT &&
                      triggerFooterKeyboardEvent
                    ) {
                      button?.focus();
                    }
                  }}
                  className={`discount ${
                    orderSummary?.totalSKUCount === 0 ? 'discount-disabled' : ''
                  } primary-font-semibold`}
                  onClick={(e) => {
                    e.stopPropagation();
                    e.preventDefault();
                    setIsPopupOpen(true);
                    setTriggerFooterKeyboardEvents(false);
                    setFooterFocusedAction(null);
                    e.currentTarget.blur();
                  }}
                  onKeyDown={(e) => {
                    if (e.key !== 'Escape') {
                      e.stopPropagation();
                    }
                    if (e.key === 'Enter') {
                      setIsPopupOpen(true);
                      setTriggerFooterKeyboardEvents(false);
                      setFooterFocusedAction(null);
                      e.currentTarget.blur();
                    }
                    if (e.key === 'Tab') {
                      e.currentTarget.blur();
                      if (orderStatus !== 'SubmittedByCustomer') {
                        setFooterFocusedAction(
                          isDraftOrder
                            ? FooterFocusedAction.DRAFT
                            : FooterFocusedAction.CHECKOUT
                        );
                      } else {
                        setFooterFocusedAction(
                          FooterFocusedAction.CANCEL_SUBMITTED
                        );
                      }
                    }
                    if (e.shiftKey && e.key === 'Tab') {
                      e.preventDefault();
                      e.currentTarget.blur();
                      if (currentPoNumber) {
                        setFooterFocusedAction(
                          FooterFocusedAction.MODIFY_PO_NUMBER
                        );
                      } else {
                        setFooterFocusedAction(
                          FooterFocusedAction.ADD_PO_NUMBER
                        );
                      }
                    }
                  }}
                  autoFocus={
                    triggerFooterKeyboardEvent &&
                    footerFocusedAction === FooterFocusedAction.DISCOUNT
                  }
                >
                  <COMMS_SVGS.AddIcon /> Discount
                </button>
                {isPopupOpen && (
                  <div
                    className="chat-action-create-order-discount-popup primary-font-regular"
                    ref={popupRef}
                  >
                    <div className="chat-action-create-order-discount-popup-header">
                      <span className="chat-action-create-order-discount-popup-title">
                        Order Level Discount: Please enter and apply the
                        discount{' '}
                        {discountType === 'percent' ? 'percentage' : 'amount'}{' '}
                        below
                      </span>
                      <div onClick={() => setIsPopupOpen(false)}>
                        <img src={SHARED_SVGS.CrossIcon} alt="Close" />
                      </div>
                    </div>
                    <div className="chat-action-create-order-discount-popup-input-container">
                      <select
                        value={discountType}
                        onChange={(e) => {
                          e.stopPropagation();
                          setDiscountType(e.target.value as any);
                        }}
                        className="chat-action-create-order-discount-popup-input-container-select"
                        onKeyDown={(e) => {
                          e.stopPropagation();
                          if (e.key === 'Escape') {
                            setIsPopupOpen(false);
                            setTriggerFooterKeyboardEvents(true);
                            setFooterFocusedAction(
                              FooterFocusedAction.DISCOUNT
                            );
                            e.currentTarget.blur();
                          }
                        }}
                        autoFocus={true}
                      >
                        <option
                          className="select-option primary-font-regular"
                          value="percent"
                        >
                          %
                        </option>
                        <option
                          className="select-option primary-font-regular"
                          value="direct"
                        >
                          {getCurrencySign()}
                        </option>
                      </select>
                      <input
                        type="number"
                        className="chat-action-create-order-discount-popup-input"
                        value={discountInputValue?.toString()}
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
                          if (
                            !discountInputValue &&
                            e.key === 'Tab' &&
                            !e.shiftKey
                          )
                            e.preventDefault();
                          if (e.key === 'Escape') {
                            setIsPopupOpen(false);
                            setTriggerFooterKeyboardEvents(true);
                            setFooterFocusedAction(
                              FooterFocusedAction.DISCOUNT
                            );
                            e.currentTarget.blur();
                          }
                        }}
                      />

                      <ZoButton
                        onClick={() => {
                          if (discountInputValue) {
                            const finalDiscount =
                              discountType === 'percent'
                                ? Number(discountInputValue) // Percent as-is
                                : toMinorCurrency(Number(discountInputValue)); // Convert to minor currency
                            applyDiscount(finalDiscount, discountType);
                            setIsPopupOpen(false);
                          }
                        }}
                        onKeyDown={(e) => {
                          e.stopPropagation();
                          if (e.key === 'Tab' && !e.shiftKey) {
                            e.preventDefault();
                          }
                          if (e.key === 'Escape') {
                            setIsPopupOpen(false);
                            setTriggerFooterKeyboardEvents(true);
                            setFooterFocusedAction(
                              FooterFocusedAction.DISCOUNT
                            );
                          }
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            if (discountInputValue) {
                              const finalDiscount =
                                discountType === 'percent'
                                  ? Number(discountInputValue)
                                  : toMinorCurrency(Number(discountInputValue));
                              applyDiscount(finalDiscount, discountType);
                              setIsPopupOpen(false);
                              setTriggerFooterKeyboardEvents(true);
                              setFooterFocusedAction(
                                FooterFocusedAction.DISCOUNT
                              );
                              e.currentTarget.blur();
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
                )}
              </div>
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
        {orderStatus === 'SubmittedByCustomer' && (
          <ZoButton
            onClick={onCancel}
            type="submit"
            variant="primaryDanger"
            label={'Cancel'}
            disabled={orderSummary?.totalSKUCount === 0}
            isLoading={isCancellingOrder}
            size={'small'}
            ref={(button) => {
              if (
                button &&
                footerFocusedAction === FooterFocusedAction.CANCEL_SUBMITTED &&
                triggerFooterKeyboardEvent
              ) {
                button?.focus();
              }
            }}
            onKeyDown={(e) => {
              e.stopPropagation();
              if (e.key === 'Enter') {
                onCancel();
                setFooterFocusedAction(null);
                setTriggerFooterKeyboardEvents(false);
              }
              if (e.shiftKey && e.key === 'Tab') {
                e.preventDefault();
                setFooterFocusedAction(FooterFocusedAction.DISCOUNT);
              } else if (e.key === 'Tab') {
                setFooterFocusedAction(FooterFocusedAction.APPROVE_SUBMITTED);
              }
            }}
          />
        )}
        {isDraftOrder && (
          <ZoButton
            onClick={() => {
              handleNotifyToBuyer();
            }}
            label={'Ask Confirmation'}
            variant="primary"
            style={{
              width: 'max-content',
              whiteSpace: 'nowrap',
            }}
            endIcon={<img src={SHARED_SVGS.PublishIcon} alt="" />}
            onKeyDown={(e) => {
              e.stopPropagation();
              if (e.shiftKey && e.key === 'Tab') {
                e.preventDefault();
                setFooterFocusedAction(FooterFocusedAction.DISCOUNT);
              }
            }}
          />
        )}
        <ZoButton
          onClick={() => {
            onCheckout();
            if (isJtbdTourActive) {
              dispatch(updateCurrentTooltipIndex(10));
            }
          }}
          className="jtbd-order-checkout-button"
          endIcon={
            orderSummary?.totalSKUCount === 0 ? (
              <COMMS_SVGS.RightArrowBlack />
            ) : (
              <COMMS_SVGS.Rightarrow />
            )
          }
          id="workbook-order-checkout-button"
          onKeyDown={(e) => {
            e.stopPropagation();
            if (e.key === 'Enter') {
              onCheckout();
              setFooterFocusedAction(null);
              setTriggerFooterKeyboardEvents(false);
            }
            if (e.shiftKey && e.key === 'Tab') {
              if (!isDraftOrder && orderStatus !== 'SubmittedByCustomer') {
                e.preventDefault();
                setFooterFocusedAction(FooterFocusedAction.DISCOUNT);
              }
              if (isDraftOrder) {
                setFooterFocusedAction(FooterFocusedAction.DRAFT);
              } else if (orderStatus === 'SubmittedByCustomer') {
                setFooterFocusedAction(FooterFocusedAction.CANCEL_SUBMITTED);
              }
            }
            if (!e.shiftKey && e.key === 'Tab') {
              e.preventDefault();
            }
          }}
          type="submit"
          variant="primary"
          label={orderStatus === 'SubmittedByCustomer' ? 'Accept' : 'Checkout'}
          disabled={orderSummary?.totalSKUCount === 0}
          isLoading={isCheckingOut}
          size={orderStatus === 'SubmittedByCustomer' ? 'small' : 'medium'}
          ref={(button) => {
            if (
              button &&
              (footerFocusedAction === FooterFocusedAction.CHECKOUT ||
                footerFocusedAction ===
                  FooterFocusedAction.APPROVE_SUBMITTED) &&
              triggerFooterKeyboardEvent
            ) {
              button?.focus();
            }
          }}
        />
      </div>
      {addPoNumber && (
        <div className="add-po-number-wrapper">
          <div className="add-po-number-wrapper-left">
            PO Number
            <input
              onBlur={() => {}}
              name="poNumber"
              onChange={(e) => setNewPoNumber(e.target.value)}
              value={newPoNumber}
              placeholder={'Enter PO Number'}
              className={'add-po-number-wrapper-left-input'}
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
          </div>
          <div className="add-po-number-wrapper-right">
            <button
              className="add-po-number-wrapper-right-save"
              onClick={() => {
                handleUpdatePONumber(newPoNumber);
              }}
              onKeyDown={(e) => {
                e.stopPropagation();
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
            {currentPoNumber !== undefined &&
              currentPoNumber?.toString().length > 0 && (
                <button
                  className="add-po-number-wrapper-right-remove"
                  onClick={() => {
                    handleUpdatePONumber('');
                  }}
                  onKeyDown={(e) => {
                    e.stopPropagation();
                    if (!e.shiftKey && e.key === 'Tab') {
                      e.preventDefault();
                    }
                    if (e.key === 'Escape' || e.key === 'Enter') {
                      e.preventDefault();
                      handleUpdatePONumber('');
                      setFooterFocusedAction(FooterFocusedAction.ADD_PO_NUMBER);
                    }
                  }}
                >
                  Remove
                </button>
              )}
          </div>
        </div>
      )}
    </div>
  );
};
