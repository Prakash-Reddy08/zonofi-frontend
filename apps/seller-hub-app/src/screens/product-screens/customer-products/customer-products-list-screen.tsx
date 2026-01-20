import React, { useState } from 'react';
import { ScreenWrapper } from '../../layout';
import './customer-products-list-screen.scss';
import {
  CategoryTreeItem,
  getExtraDetails,
  ProductCardVariant,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { useParams } from 'react-router-dom';
import {
  CartIconButton,
  CustomerProductList,
  OrderProductActionType,
  PriceUpdatedProduct,
  useCustomerProductListForCart,
} from '@zonofi/seller-hub';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';

export const CustomerProductsListScreen: React.FC = () => {
  const { customerId } = useParams();
  const customerDetails = useAppSelector(getExtraDetails);

  const {
    productsData,
    categoryTree,
    setSelectedCategories,
    isLoading,
    setShowFilter,
    showFilter,
    showSearch,
    setShowSearch,
    segmentFilters,
    setSelectedSegment,
  } = useCustomerProductListForCart();

  return (
    <ScreenWrapper
      headerProps={{
        title: 'Select Products',
        subtitle: customerDetails?.customerName,
        rightIcons: [
          {
            icon: <SearchIcon color="#ffffff" />,
            onPress: () => setShowSearch(true),
          },
          {
            icon: (
              <CartIconButton
                customerId={customerId}
                cartStyle={'cart-view-style'}
              />
            ),
            allowCustomStyle: true,
          },
        ],
        search: {
          enabled: showSearch,
          onSearchAction: () => setShowSearch(false),
        },
      }}
    >
      <></>
    </ScreenWrapper>
  );
};
