import { ProductList, useProductList } from '@zonofi/seller-hub';
import React from 'react';
import { ScreenWrapper } from '../../layout';
import { ProductCardVariant } from '@zonofi/zono-money-store';

export const ProductAvailablityScreen: React.FC = () => {
  const {
    productsData,
    pageNo,
    lastItemRef,
    isPageLoading,
    onScroll,
    categoryTree,
    setSelectedCategories,
    total,
    onSearchCancel,
    searchKey,
    toggleProductAvaiablity,
  } = useProductList();

  return (
    <ScreenWrapper headerProps={{ title: 'Product Availability' }}>
      <ProductList
        data={productsData}
        onScroll={onScroll}
        lastItemRef={lastItemRef}
        pageNo={pageNo}
        isPageLoading={isPageLoading}
        variant={ProductCardVariant.STOCK}
        searchPlaceholder={'Search for Product'}
        total={total}
        searchKey={searchKey}
        onSearchCancel={onSearchCancel}
        categoryTree={categoryTree}
        updateSelectedCategories={setSelectedCategories}
        toggleProductAvaiablity={toggleProductAvaiablity}
      />
    </ScreenWrapper>
  );
};
