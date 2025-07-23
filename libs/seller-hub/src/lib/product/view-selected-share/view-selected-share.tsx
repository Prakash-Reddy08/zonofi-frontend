import React from 'react';
import './view-selected-share.scss';
import { View, Text } from '../../common';
import {
  getSelectedProducts,
  ProductCardVariant,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { ProductCard } from '../product-list/product-card';
import { SVGS } from '../../assets';
import { useNavigate } from 'react-router-dom';
import { SELLER_WEBAPP_SHARE_ROUTES } from '../../constants';

interface ViewShareSelectedProps {}

export const ViewSelectedShare: React.FC<ViewShareSelectedProps> = () => {
  const selectedProducts = useAppSelector(getSelectedProducts);
  const navigate = useNavigate();
  return (
    <View className="view-selected-share">
      <View className="view-selected-share-header">
        <img src={SVGS.Products} alt="products-icon" />
        <Text className="view-selected-share-header-text font-bold">
          {selectedProducts?.length} items
        </Text>
      </View>
      <View className="view-selected-share-wrapper">
        <View className="view-selected-share-wrapper-content">
          {selectedProducts?.map((product) => {
            return (
              <ProductCard
                key={product.id}
                variant={ProductCardVariant.VIEW_PRODUCT}
                product={product}
              />
            );
          })}
        </View>
      </View>
      {selectedProducts.length > 0 && (
        <View className="view-selected-share-footer">
          <View
            className="view-selected-share-footer-btn"
            onPress={() => {
              navigate(SELLER_WEBAPP_SHARE_ROUTES.SELECT_SHARE_TEMPLATE);
            }}
          >
            <Text className="view-selected-share-footer-btn-text font-semibold">
              Select Template
            </Text>
          </View>
        </View>
      )}
    </View>
  );
};
