import React from 'react';
import { ZoButton } from '@zonofi/zo-components';
import './order-success.scss';
import { SHARED_PNGS, SHARED_SVGS } from '@zonofi/shared';
import { CheckoutScreenDataTypeEnum } from '../hooks/interface';
export interface OrderSuccessProps {
  orderId: string;
  productQuantity: string;
  channelName: string;
  primaryBtnClick: () => void;
  onClose: () => void;
  type: CheckoutScreenDataTypeEnum | undefined;
}
export const OrderSuccess: React.FC<OrderSuccessProps> = ({
  orderId,
  productQuantity,
  channelName,
  primaryBtnClick,
  onClose,
  type,
}) => {
  return (
    <div className="order-success-container">
      <div className="order-success-container-header">
        <SHARED_SVGS.CloseCross onClick={onClose} />
      </div>
      <div className="order-success-container-content">
        <div className="order-success-image">
          <img src={SHARED_PNGS.CheckoutPng} alt="" />
        </div>
        <div className="order-details">
          <h2 className="order-success-heading primary-font-bold">
            {type === CheckoutScreenDataTypeEnum.APPROVE
              ? 'Order Approved!'
              : 'Checkout Successfull!'}
          </h2>
          <p className="order-success-text primary-font-regular">
            The order for{' '}
            <strong className="order-success-text-channelName primary-font-bold">
              {channelName}
            </strong>{' '}
            has been successfully{' '}
            {type === CheckoutScreenDataTypeEnum.APPROVE
              ? 'approved'
              : 'checked out'}{' '}
            with {productQuantity} products. Your Order ID's are {orderId}.
          </p>
          <p className="order-success-subtitle primary-font-regular">
            View the order details in Threads.
          </p>
        </div>
        <ZoButton
          className="order-success-button"
          onClick={primaryBtnClick}
          label={'Close'}
        />
      </div>
    </div>
  );
};
