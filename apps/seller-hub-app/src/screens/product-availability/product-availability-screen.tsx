import { ProductList, useProductList } from '@zonofi/seller-hub';
import React, { useState } from 'react';
import { BaseLayout } from '../../layout';
import { ProductCardVariant } from '@zonofi/zono-money-store';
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
  } = useProductList();

  const [showSearch, setShowSearch] = useState(false);

  return (
    <BaseLayout
      headerProps={{
        title: 'Product Availability',
        rightIcons: [
          {
            icon: <SearchIcon color="#ffffff" />,
            onPress: () => setShowSearch(true),
          },
        ],
        search: {
          showSearch,
          placeholderText: 'Search for Product',
          onSearchLeft: () => {
            setShowSearch(false);
            onSearchCancel();
          },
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
      />
    </BaseLayout>
  );
};
