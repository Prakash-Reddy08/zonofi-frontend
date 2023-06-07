import React from 'react';

/* eslint-disable-next-line */
export interface CartTabsProps {
  variant: 'continuous' | 'separated';
}

export const CartTabs: React.FC<CartTabsProps> = ({ variant }) => {
  return (
    <div>
      <h1>Welcome to CartTabs!</h1>
    </div>
  );
};

export default CartTabs;
