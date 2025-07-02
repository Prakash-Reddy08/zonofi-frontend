import React, { useState, useMemo, useCallback, useEffect } from 'react';
import SwipeableDrawer from '@mui/material/SwipeableDrawer';
import Box from '@mui/material/Box';
import clsx from 'clsx';
import './discount-modal.scss';
import { DiscountType, OrderDiscountLevel } from '../../constants';
import { getFormattedAmount } from '@zonofi/common/functions/format-amount';
import { OrderDataLine, OrderDataSummary } from '@zonofi/zono-money-store';
import { ItemLevelSummary } from './item-level-summary';
import { OrderLedgerSummary } from './order-ledger-summary';

interface AddOrderDiscountModalProps {
  open: boolean;
  onClose: () => void;
  onApply: (
    line: OrderDataLine,
    discountType: DiscountType,
    discount: number,
    orderDiscountType: OrderDiscountLevel
  ) => void;
  data: OrderDataLine;
  orderSummary?: OrderDataSummary;
  orderDiscountType: OrderDiscountLevel;
  orderLevelDiscount?: {
    discount: number;
  };
}

// Dummy constants for web version (replace with real ones as needed)
const Strings = {
  CANCEL: 'Cancel',
  APPLY: 'Apply',
  OLD_PRICE: 'Old Price',
  NEW_PRICE: 'New Price',
  QUANTITY: 'Quantity',
  INLINE_PRICE: 'Inline Price',
  ESTIMATE: 'Estimate',
  DISCOUNT_INFO_LABEL_PERCENT: 'Enter discount percent',
  DISCOUNT_INFO_LABEL_VALUE: 'Enter discount value',
  RUPEE_SIGN: '₹',
  PERCENT: '%',
  ENTER_VALUE: 'Enter value',
  PERCENT_DISCOUNT_MAX: 'Max 100%',
  DISCOUNT_VALUE_MAX: 'Max discount is X',
  ADD_ITEM_LEVEL_DISC: 'Add Item Level Discount',
  ADD_ORDER_LEVEL_DISC: 'Add Order Level Discount',
  PACK_SIZE: 'Pack Size:',
  PTS: 'PTS',
};

// Dummy validation (replace with real one)
const amountValidate = (val: string): { error: string } => {
  if (!val || isNaN(Number(val))) return { error: 'Invalid amount' };
  if (Number(val) < 0) return { error: 'Negative not allowed' };
  return { error: '' };
};

// Main Modal Component
function DiscountModal({
  open,
  onClose,
  onApply,
  data,
  orderSummary,
  orderDiscountType,
  orderLevelDiscount,
}: AddOrderDiscountModalProps) {
  const [discountType, setDiscountType] = useState<DiscountType>('percent');
  const [discountValue, setDiscountValue] = useState('');
  const [error, setError] = useState('');

  const handleClose = useCallback(() => {
    onClose && onClose();
    setDiscountType('percent');
    if (
      orderLevelDiscount &&
      orderLevelDiscount.discount &&
      orderDiscountType === 'order'
    ) {
      setDiscountValue(String(orderLevelDiscount.discount));
    } else {
      setDiscountValue('');
    }
  }, [onClose, orderLevelDiscount, orderDiscountType]);

  useEffect(() => {
    if (
      orderLevelDiscount &&
      orderLevelDiscount.discount &&
      orderDiscountType === 'order'
    ) {
      setDiscountValue(String(orderLevelDiscount.discount));
    } else {
      setDiscountValue('');
    }
  }, [orderLevelDiscount, orderDiscountType]);

  const maxDiscountValue = useMemo(() => {
    return orderDiscountType === 'item'
      ? data?.price * data?.newQty
      : Number(orderSummary?.total) + Number(orderSummary?.discount);
  }, [data, orderSummary, orderDiscountType]);

  const discountPerQnty = useMemo(
    () => Number(discountValue) / (data?.newQty || 1),
    [discountValue, data?.newQty]
  );

  const handleApply = () => {
    const orderline =
      orderDiscountType === 'item' ? data : orderSummary?.lines?.[0];
    if (orderline) {
      onApply(
        orderline,
        discountType,
        Number(discountValue),
        orderDiscountType
      );
      handleClose();
    }
  };

  const newPrice = useMemo(() => {
    const price =
      orderDiscountType === 'item'
        ? data?.price
        : Number(orderSummary?.total || 0) +
          Number(orderSummary?.discount || 0);
    if (!price) return 0;
    if (discountType === 'percent') {
      return price - price * Number(discountValue) * 0.01;
    }
    if (orderDiscountType === 'item') {
      return price - discountPerQnty;
    }
    return price - Number(discountValue);
  }, [
    data,
    discountValue,
    discountType,
    orderSummary,
    orderDiscountType,
    discountPerQnty,
  ]);

  const actions = [
    {
      text: Strings.CANCEL,
      onClick: handleClose,
      className: 'discount-modal__button discount-modal__button--secondary',
    },
    {
      text: Strings.APPLY,
      onClick: handleApply,
      className: clsx(
        'discount-modal__button',
        'discount-modal__button--primary'
      ),
      disabled: Boolean(error) || !discountValue,
    },
  ];

  const estimate = [
    {
      text: Strings.OLD_PRICE,
      value: `₹${
        orderDiscountType === 'item'
          ? data?.price
          : Number(orderSummary?.total || 0) +
            Number(orderSummary?.discount || 0)
      }`,
    },
    {
      text: `${
        discountType === 'percent' ? `${discountValue}%` : `₹${discountValue}`
      } Discount`,
      value:
        discountType === 'percent' && discountValue
          ? `₹${(
              (orderDiscountType === 'item'
                ? Number(data?.price) * Number(discountValue)
                : (Number(orderSummary?.total || 0) +
                    Number(orderSummary?.discount || 0)) *
                  Number(discountValue)) / 100
            ).toFixed(2)}`
          : orderDiscountType === 'item'
          ? `₹${discountPerQnty.toFixed(2)}`
          : `₹${discountValue}`,
      highlight: true,
      divider: true,
    },
    {
      text: Strings.NEW_PRICE,
      value: `₹${newPrice.toFixed(2)}`,
    },
    {
      text: Strings.QUANTITY,
      value: data?.quantity || '0',
      divider: true,
      level: 'item',
    },
    {
      text: Strings.INLINE_PRICE,
      value: `₹${getFormattedAmount(
        Number(((data?.newQty || 0) * newPrice).toFixed(2))
      )}`,
      level: 'item',
    },
  ];

  // useEffect(() => {
  //   const validation = amountValidate(discountValue);
  //   if (validation.error) {
  //     setError(validation.error);
  //   } else if (discountType === 'percent') {
  //     if (Number(discountValue) > 100) {
  //       setError(Strings.PERCENT_DISCOUNT_MAX);
  //     } else {
  //       setError('');
  //     }
  //   } else {
  //     if (Number(discountValue) > maxDiscountValue) {
  //       setError(
  //         Strings.DISCOUNT_VALUE_MAX.replace('X', maxDiscountValue?.toString())
  //       );
  //     } else {
  //       setError('');
  //     }
  //   }
  // }, [discountValue, discountType, orderDiscountType, maxDiscountValue]);

  return (
    <SwipeableDrawer
      anchor="bottom"
      open={open}
      onClose={onClose}
      onOpen={() => {}}
      disableSwipeToOpen={true}
      PaperProps={{ className: 'discount-modal__drawer-paper' }}
    >
      <Box className="discount-modal__container">
        <div className="discount-modal__header font-semibold">
          {orderDiscountType === 'item'
            ? Strings.ADD_ITEM_LEVEL_DISC
            : Strings.ADD_ORDER_LEVEL_DISC}
        </div>
        <div className="discount-modal__summary">
          {orderDiscountType === 'item' ? (
            <ItemLevelSummary data={data} />
          ) : (
            <OrderLedgerSummary orderSummary={orderSummary} />
          )}
          <div className="discount-modal__input-section">
            <div className="discount-modal__input-label font-medium">
              <span>
                {discountType === 'percent'
                  ? Strings.DISCOUNT_INFO_LABEL_PERCENT
                  : Strings.DISCOUNT_INFO_LABEL_VALUE}
              </span>
            </div>
            <div
              className="discount-modal__input-row"
              style={{ border: `1px solid '#758195` }}
            >
              <div className="discount-modal__toggle-group">
                <button
                  className={clsx(
                    'discount-modal__toggle-button',
                    discountType === 'direct' &&
                      'discount-modal__toggle-button--selected discount-modal__toggle-button--rupee-padding'
                  )}
                  onClick={() => {
                    setDiscountType('direct');
                    setDiscountValue('');
                  }}
                  type="button"
                >
                  {Strings.RUPEE_SIGN}
                </button>
                <button
                  className={clsx(
                    'discount-modal__toggle-button',
                    discountType === 'percent' &&
                      'discount-modal__toggle-button--selected'
                  )}
                  onClick={() => {
                    setDiscountType('percent');
                    setDiscountValue('');
                  }}
                  type="button"
                >
                  {Strings.PERCENT}
                </button>
              </div>
              <input
                className="discount-modal__input"
                placeholder={Strings.ENTER_VALUE}
                type="number"
                value={discountValue}
                onChange={(e) => setDiscountValue(e.target.value)}
                min={0}
              />
            </div>
            {error && <div className="discount-modal__error">{error}</div>}
          </div>
          <div className="discount-modal__estimate">
            <div className="discount-modal__estimate-label">
              {Strings.ESTIMATE}
            </div>
            {estimate
              .filter((_) =>
                orderDiscountType === 'order' ? _.level !== 'item' : true
              )
              .map((item, idx) => (
                <React.Fragment key={idx}>
                  <div
                    className={clsx(
                      'discount-modal__estimate-row',
                      item.highlight &&
                        'discount-modal__estimate-row--highlight'
                    )}
                  >
                    {item.text}
                    <span>{item.value}</span>
                  </div>
                  {item.divider && <div className="discount-modal__divider" />}
                </React.Fragment>
              ))}
          </div>
        </div>
        <div className="discount-modal__actions">
          {actions.map((button, idx) => (
            <button
              key={button.text}
              className={button.className}
              onClick={button.onClick}
              disabled={button.disabled}
              type="button"
            >
              {button.text}
            </button>
          ))}
        </div>
      </Box>
    </SwipeableDrawer>
  );
}

export { DiscountModal };
