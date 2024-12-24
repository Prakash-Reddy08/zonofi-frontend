import { SVGS } from '@zonofi/zono-money-design-system';
import { OrderData } from '@zonofi/zono-money-helpers';
import React from 'react';

interface OrderDetailsSummaryProps {
  orderDetails: OrderData;
  showOrderEdit: boolean;
}

export const OrderDetailsSummary: React.FC<OrderDetailsSummaryProps> = ({
  orderDetails,
  showOrderEdit,
}) => {
  return (
    <div className="order-details-summary">
      <div className="order-details-summary-header font-primary-semibold">
        <img src={SVGS.NotesIcon} />
        <span>{showOrderEdit ? 'Requirement' : 'Bill Details'}</span>
      </div>
      <div className="order-details-summary-items font-primary">
        <div className="order-details-summary-item">
          <span>Total Items</span>
          <span>
            {orderDetails?.lines?.length < 10
              ? orderDetails?.lines?.length.toString().padStart(2, '0')
              : orderDetails?.lines?.length}
          </span>
        </div>
        <div className="order-details-summary-item">
          <span>Total Quantity</span>
          <span>
            {orderDetails?.totalQuantity < 10
              ? orderDetails?.totalQuantity?.toString().padStart(2, '0')
              : orderDetails?.totalQuantity}
          </span>
        </div>
      </div>
    </div>
  );
};
