import React from 'react';
import {
  FilterButton,
  ProductFilters,
  ProductList,
  useProductList,
} from '@zonofi/seller-hub';
import { BaseLayout } from '../../../layout';
import {
  ProductCardVariant,
  FilterRoute,
  CategoryTreeItem,
} from '@zonofi/zono-money-store';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';

export const ProductShareScreen: React.FC = () => {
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
    selectedProducts,
    onSelectProduct,
    filterIndex,
    setFilterIndex,
    segmentFilters,
    setSelectedSegment,
  } = useProductList();

  return (
    <BaseLayout
      headerProps={{
        title: 'Share Availabilty',
        rightIcons: [
          {
            icon: <SearchIcon color="#ffffff" />,
            onPress: () => setShowSearch(true),
          },
          {
            icon: <FilterButton route={FilterRoute.Product} />,
            onPress: () => {
              setFilterIndex(0);
              setShowFilter(true);
            },
          },
        ],
        search: {
          enabled: showSearch,
          placeholderText: 'Search for Product',
          onSearchAction: () => {
            setShowSearch(false);
            onSearchCancel();
          },
        },
      }}
      screenProps={{ onScroll }}
      filterProps={{
        chipFilters: (
          <ProductFilters
            segments={segmentFilters}
            categories={categoryTree as CategoryTreeItem}
            updateSelectedCategories={setSelectedCategories}
            updateSelectedSegments={setSelectedSegment}
          />
        ),
      }}
    >
      <ProductList
        data={productsData}
        onScroll={onScroll}
        lastItemRef={lastItemRef}
        pageNo={pageNo}
        isPageLoading={isPageLoading}
        variant={ProductCardVariant.SHARE_PRODUCT}
        total={total}
        searchKey={searchKey as string}
        toggleProductAvaiablity={toggleProductAvaiablity}
        isLoading={isLoading}
        filterIndex={filterIndex}
        setFilterIndex={setFilterIndex}
        setShowFilter={setShowFilter}
        showFilter={showFilter}
        selectedProducts={selectedProducts}
        onSelectProduct={onSelectProduct}
      />
    </BaseLayout>
  );
};
