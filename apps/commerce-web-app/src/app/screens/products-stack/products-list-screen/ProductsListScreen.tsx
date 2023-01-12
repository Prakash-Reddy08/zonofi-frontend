import { LinearGradientCard } from '@zonofi/shared';
import React from 'react';
import { ProductsModal } from '@zonofi/commerce-products-stack';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../navigation/routes';

interface ProductsListScreenProps {}

export const ProductsListScreen: React.FC<ProductsListScreenProps> = () => {
  const navigate = useNavigate();

  const navigateToDetails = () => {
    navigate(`${ROUTES.ORDER_DETAILS_SCREEN}`);
  };

  return (
    <LinearGradientCard>
      <ProductsModal navigate={navigateToDetails} />
    </LinearGradientCard>
  );
};
