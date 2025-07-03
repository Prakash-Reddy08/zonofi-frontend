import { ProductList, useProductList } from '@zonofi/seller-hub';
import React from 'react';
import { ScreenWrapper } from '../../../layout';
import { ProductCardVariant } from '@zonofi/zono-money-store';

export const GeneralPricingScreen: React.FC = () => {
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
    onSavePrices,
    onUpdatePrice,
    updatedProducts,
  } = useProductList();

  return (
    <ScreenWrapper headerProps={{ title: 'Product Availability' }}>
      <ProductList
        data={productsData}
        onScroll={onScroll}
        lastItemRef={lastItemRef}
        pageNo={pageNo}
        isPageLoading={isPageLoading}
        variant={ProductCardVariant.EDIT_PRICE}
        searchPlaceholder={'Search for Product'}
        total={total}
        searchKey={searchKey}
        onSearchCancel={onSearchCancel}
        categoryTree={categoryTree}
        updateSelectedCategories={setSelectedCategories}
        updatedProducts={updatedProducts}
        onUpdatePrice={onUpdatePrice}
        onSavePrices={onSavePrices}
      />
    </ScreenWrapper>
  );
};
