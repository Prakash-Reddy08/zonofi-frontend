import React from 'react';
import { useNavigate } from 'react-router-dom';
import { getCartByCustomer, useAppSelector } from '@zonofi/zono-money-store';
import { ReactComponent as CartIcon } from '@zonofi/svg-icons/cart.svg';
import { FIELD_OPS_ROUTES } from '../../constants';
import './cart-icon-button.scss';

interface CartIconButtonProps {
  customerId?: string;
  color?: string;
}

export const CartIconButton: React.FC<CartIconButtonProps> = ({
  customerId,
  color = '#ffffff',
}) => {
  const navigate = useNavigate();
  const customerCart = useAppSelector((state) =>
    getCartByCustomer(state, customerId ?? '')
  );

  return (
    <div
      className="cart-icon"
      onClick={() => {
        navigate(`${FIELD_OPS_ROUTES.OFFLINE_CART_LIST}/${customerId ?? ''}`);
      }}
    >
      <CartIcon color={color} />
      {customerCart?.lines && customerCart.lines.length > 0 && (
        <div className="cart-icon-count font-regular">
          {customerCart.lines.length}
        </div>
      )}
    </div>
  );
};
