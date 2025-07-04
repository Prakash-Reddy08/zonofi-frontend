import { CommonButton, ProductList, useProductList } from '@zonofi/seller-hub';
import React from 'react';
import { BaseLayout } from '../../../layout';
import { ProductCardVariant } from '@zonofi/zono-money-store';
import './general-pricing-screen.scss';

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
    updateLoading,
  } = useProductList();

  return (
    <BaseLayout
      headerProps={{ title: 'Global Product Prices' }}
      screenProps={{ onScroll }}
    >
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
      />
      {Object.keys(updatedProducts).length > 0 && (
        <div className="save-prices-btn">
          <CommonButton
            text="Save Prices"
            onPress={onSavePrices}
            loading={updateLoading}
            spinnerColor={'white'}
          />
        </div>
      )}
    </BaseLayout>
  );
};
