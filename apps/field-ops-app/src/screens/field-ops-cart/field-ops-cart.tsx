import React from 'react';
import './field-ops-cart.scss';
import { ScreenWrapper } from '../layout';
import {
  Avatar,
  FIELD_OPS_ROUTES,
  NetworkStatus,
  SVGS,
} from '@zonofi/seller-hub';
import { getAllCustomersCart, useAppSelector } from '@zonofi/zono-money-store';
import { useNavigate } from 'react-router-dom';
import { ReactComponent as CartIcon } from '@zonofi/svg-icons/cart.svg';
import { ReactComponent as ArrowRightIcon } from '@zonofi/svg-icons/arrow_right.svg';
import { getFormattedAmount } from '@zonofi/common';

export const FieldOpsCart: React.FC = () => {
  const navigate = useNavigate();
  const carts = useAppSelector(getAllCustomersCart);

  const onCardClick = (customerId: string) => {
    navigate(FIELD_OPS_ROUTES.OFFLINE_CART.replace(':customerId', customerId));
  };

  console.log('carts: ', carts);

  return (
    <ScreenWrapper
      headerProps={{
        title: 'Sync or Check out Pending Cart(s)',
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
                onClick={() => onCardClick(customerId)}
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
                    <span className=" font-semibold">
                      {details?.customerName}
                    </span>
                  </div>
                  <ArrowRightIcon color="#8C8C8C" width={16} />
                </div>
                <div className="field-ops-cart-customer-card-divider" />
                <div className="field-ops-cart-customer-card-section-2 font-semibold">
                  <div className="field-ops-cart-customer-card-section-2-item">
                    <div className="field-ops-cart-customer-card-section-2-item-header">
                      Status
                    </div>
                    <div className="field-ops-cart-customer-card-section-2-item-content">
                      Synced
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
    </ScreenWrapper>
  );
};
