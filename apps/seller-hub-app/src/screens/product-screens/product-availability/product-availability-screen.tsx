import React from 'react';
import {
  FilterButton,
  ProductFilters,
  ProductList,
  useProductList,
} from '@zonofi/seller-hub';
import { BaseLayout } from '../../../layout';
import {
  dispatch,
  ProductCardVariant,
  FilterRoute,
  updateSelectedProducts,
  CategoryTreeItem,
} from '@zonofi/zono-money-store';
import { ReactComponent as BackArrow } from '@zonofi/svg-icons/back-arrow.svg';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import { ReactComponent as ShareIcon } from '@zonofi/svg-icons/share.svg';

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
    selectedProducts,
    onSelectProduct,
    setSelectedProducts,
    filterIndex,
    setFilterIndex,
    sharing,
    setSharing,
    segmentFilters,
    setSelectedSegment,
  } = useProductList();

  return (
    <BaseLayout
      headerProps={{
        title: sharing ? 'Share Availabilty' : 'Product Availability',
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
          ...(!sharing
            ? [
                {
                  icon: <ShareIcon color="#ffffff" />,
                  onPress: () => setSharing((prev) => !prev),
                },
              ]
            : []),
        ],
        ...(sharing && {
          leftIcon: {
            icon: <BackArrow color="#ffffff" />,
            onPress: () => {
              setSharing(false);
              setSelectedProducts(new Set());
              dispatch(updateSelectedProducts([]));
            },
          },
        }),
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
        variant={
          sharing ? ProductCardVariant.SHARE_PRODUCT : ProductCardVariant.STOCK
        }
        total={total}
        searchKey={searchKey as string}
        toggleProductAvaiablity={toggleProductAvaiablity}
        filterIndex={filterIndex}
        setFilterIndex={setFilterIndex}
        isLoading={isLoading}
        setShowFilter={setShowFilter}
        showFilter={showFilter}
        selectedProducts={selectedProducts}
        onSelectProduct={onSelectProduct}
      />
    </BaseLayout>
  );
};
