import { SVGS } from '@zonofi/zono-money-design-system';
import React from 'react';
import './cart-icon.scss';
interface CartIconProps {
  onCartClick: () => void;
  itemsCount: number;
}
export const CartIcon: React.FC<CartIconProps> = ({
  onCartClick,
  itemsCount,
}) => {
  return (
    <div className="cart-icon-container">
      <img
        className="cart-icon-container-image"
        src={SVGS.Cart}
        onClick={onCartClick}
        alt=""
      />
      <span className="cart-icon-container-badge font-primary">
        {itemsCount}
      </span>
    </div>
  );
};
