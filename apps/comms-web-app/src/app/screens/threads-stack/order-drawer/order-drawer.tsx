import React from 'react';

interface OrderDrawerProps {
  onClose: () => void;
}

export const OrderDrawer: React.FC<OrderDrawerProps> = ({ onClose }) => {
  return <div>Order details</div>;
};
