import React from 'react';
import {
  CommonButton,
  FilterButton,
  ProductList,
  SuccessModal,
  useProductList,
} from '@zonofi/seller-hub';
import { BaseLayout } from '../../../layout';
import { FilterRoute, ProductCardVariant } from '@zonofi/zono-money-store';
import './general-pricing-screen.scss';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';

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
    successState,
    setSuccessState,
    isLoading,
    setShowFilter,
    showFilter,
    setShowSearch,
    showSearch,
  } = useProductList();

  return (
    <BaseLayout
      headerProps={{
        title: 'Global Product Prices',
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
        showSearch,
        placeholderText: 'Search for Product',
        onSearchLeft: () => {
          setShowSearch(false);
          onSearchCancel();
        },
      }}
      screenProps={{ onScroll }}
    >
      <ProductList
        data={productsData}
        onScroll={onScroll}
        lastItemRef={lastItemRef}
        pageNo={pageNo}
        isPageLoading={isPageLoading}
        variant={ProductCardVariant.EDIT_PRICE}
        total={total}
        searchKey={searchKey}
        categoryTree={categoryTree}
        updateSelectedCategories={setSelectedCategories}
        updatedProducts={updatedProducts}
        onUpdatePrice={onUpdatePrice}
        isLoading={isLoading}
        setShowFilter={setShowFilter}
        showFilter={showFilter}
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
      <SuccessModal
        open={successState}
        onClose={() => setSuccessState(false)}
        message={'Pricing Updated Successfully!'}
        description={'Pricing for your products had been updated successfully'}
      />
    </BaseLayout>
  );
};
