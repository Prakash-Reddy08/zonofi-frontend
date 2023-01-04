import { colors, LinearGradientCard, LoadingSpinner } from '@zonofi/shared';
import React from 'react';
import { ProductsModal } from '@zonofi/commerce-products-stack';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ROUTES } from '../../../navigation/routes';
import {
  dispatch,
  getActiveOrder,
  updateOrderDetails,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

interface ProductsListScreenProps {}

export const ProductsListScreen: React.FC<ProductsListScreenProps> = () => {
  const navigate = useNavigate();
  const orderDetails = useAppSelector(getActiveOrder);

  const navigateToDetails = () => {
   
    navigate(`${ROUTES.ORDER_DETAILS_SCREEN}?order-details=${true}`);
  };

  return (
    <LinearGradientCard
      colors={[
        colors.backgroundLinearGradient.firstColor,
        colors.backgroundLinearGradient.secondColor,
      ]}
    >
      <ProductsModal navigate={navigateToDetails} />
    </LinearGradientCard>
  );
};
