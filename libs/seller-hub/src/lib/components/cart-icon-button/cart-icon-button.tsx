import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  APP_TYPE,
  getAppType,
  getCartByCustomer,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { ReactComponent as CartIcon } from '@zonofi/svg-icons/cart.svg';
import { FIELD_OPS_ROUTES } from '../../constants';
import './cart-icon-button.scss';
import { TouchableOpacity } from '@zonofi/seller-hub/common';

interface CartIconButtonProps {
  customerId?: string;
  color?: string;
  cartStyle?: string;
}

export const CartIconButton: React.FC<CartIconButtonProps> = ({
  customerId,
  color = '#ffffff',
  cartStyle = '',
}) => {
  const navigate = useNavigate();
  const appType = useAppSelector(getAppType);
  const customerCart = useAppSelector((state) =>
    getCartByCustomer(state, customerId ?? '')
  );

  const onCartPress = () => {
    if (appType === APP_TYPE.FIELDS_OPS) {
      navigate(`${FIELD_OPS_ROUTES.OFFLINE_CART_LIST}/${customerId ?? ''}`);
    } else if (appType === APP_TYPE.SELLER_HUB) {
    }
  };

  return (
    <TouchableOpacity
      className={`cart-icon ${cartStyle}`}
      onPress={onCartPress}
    >
      <CartIcon color={color} />
      {customerCart?.lines && customerCart.lines.length > 0 && (
        <div className="cart-icon-count font-regular">
          {customerCart.lines.length}
        </div>
      )}
    </TouchableOpacity>
  );
};
