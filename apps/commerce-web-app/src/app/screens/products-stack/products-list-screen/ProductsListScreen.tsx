import { LinearGradientCard } from '@zonofi/shared';
import React from 'react';
import { ProductsModal } from '@zonofi/commerce-products-stack';
import { useLocation, useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../navigation/routes';

interface ProductsListScreenProps {}

export const ProductsListScreen: React.FC<ProductsListScreenProps> = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const fromSchemes = location.state.fromSchemes;
  console.log(fromSchemes, 'schemes');

  const navigateToDetails = () => {
    if (fromSchemes) {
      navigate(`${ROUTES.CREATE_SCHEMES_SCREEN}`);
    } else {
      navigate(`${ROUTES.ORDER_DETAILS_SCREEN}`);
    }
  };

  return (
    <LinearGradientCard>
      <ProductsModal navigate={navigateToDetails} />
    </LinearGradientCard>
  );
};
