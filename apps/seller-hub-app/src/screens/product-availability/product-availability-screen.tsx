import React from 'react';
import { FilterButton, ProductList, useProductList } from '@zonofi/seller-hub';
import { BaseLayout } from '../../layout';
import { FilterRoute, ProductCardVariant } from '@zonofi/zono-money-store';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';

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
    isLoading,
    setShowFilter,
    showFilter,
    setShowSearch,
    showSearch,
  } = useProductList();

  return (
    <BaseLayout
      headerProps={{
        title: 'Product Availability',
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
        variant={ProductCardVariant.STOCK}
        total={total}
        searchKey={searchKey}
        categoryTree={categoryTree}
        updateSelectedCategories={setSelectedCategories}
        toggleProductAvaiablity={toggleProductAvaiablity}
        isLoading={isLoading}
        setShowFilter={setShowFilter}
        showFilter={showFilter}
      />
    </BaseLayout>
  );
};
