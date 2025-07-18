import React from 'react';
import './pricing-products-screen.scss';
import {
  FilterButton,
  useProductByCustomerList,
  ProductList,
} from '@zonofi/seller-hub';
import { ScreenWrapper } from '../../../layout';
import { useNavigate } from 'react-router-dom';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import { ReactComponent as Arrowleft } from '@zonofi/svg-icons/arrow_left.svg';
import {
  FilterRoute,
  getOrderDetails,
  ProductCardVariant,
  useAppSelector,
} from '@zonofi/zono-money-store';

export const PricingProductScreen: React.FC = () => {
  const navigate = useNavigate();
  const { customerName } = useAppSelector(getOrderDetails);

  const {
    productsData,
    pageNo,
    lastItemRef,
    isPageLoading,
    categoryTree,
    total,
    onSearchCancel,
    setSelectedCategories,
    searchKey,
    onScroll,
    isLoading,
    showFilter,
    setShowFilter,
    setShowSearch,
    showSearch,
  } = useProductByCustomerList();

  return (
    <ScreenWrapper
      headerProps={{
        title: 'Customer Pricing',
        subtitle: customerName,
        onLeftPress: () => navigate(-1),
        leftIcon: <Arrowleft color="#ffffff" />,
        showSearch,
        placeholderText: 'Search for Products',
        onSearchLeft: () => {
          setShowSearch(false);
          onSearchCancel();
        },
        rightIcons: [
          {
            icon: <SearchIcon color="#ffffff" />,
            onPress: () => setShowSearch(true),
          },
          {
            icon: <FilterButton route={FilterRoute.Product} />,
            onPress: () => setShowFilter(true),
          },
        ],
      }}
    >
      <ProductList
        data={productsData}
        lastItemRef={lastItemRef}
        pageNo={pageNo}
        onScroll={onScroll}
        isPageLoading={isPageLoading}
        variant={ProductCardVariant.EDIT_PRICE}
        total={total}
        searchKey={searchKey as string}
        categoryTree={categoryTree}
        updateSelectedCategories={setSelectedCategories}
        isLoading={isLoading}
        setShowFilter={setShowFilter}
        showFilter={showFilter}
      />
    </ScreenWrapper>
  );
};
