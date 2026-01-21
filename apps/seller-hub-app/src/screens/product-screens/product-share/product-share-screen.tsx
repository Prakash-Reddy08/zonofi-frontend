import React from 'react';
import {
  FilterButton,
  ProductList,
  useProductList,
  ShareProductAction,
} from '@zonofi/seller-hub';
import { BaseLayout } from '../../layout';
import {
  ProductCardVariant,
  FilterRoute,
  CategoryTreeItem,
} from '@zonofi/zono-money-store';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';

export const ProductShareScreen: React.FC = () => {
  const {
    productsData,
    lastItemRef,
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
    isEndOfList,
    setSelectedSegment,
    showImage,
  } = useProductList();

  return (
    <>
      <BaseLayout
        headerProps={{
          title: 'Share Availability',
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
        screenProps={{
          disableScroll: true,
        }}
      >
        <ProductList
          data={productsData}
          onScroll={onScroll}
          lastItemRef={lastItemRef}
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
          isEndOfList={isEndOfList}
          segments={segmentFilters}
          categories={categoryTree as CategoryTreeItem}
          updateSelectedCategories={setSelectedCategories}
          updateSelectedSegments={setSelectedSegment}
        />
      </BaseLayout>
      <ShareProductAction
        productsData={productsData}
        selectedProducts={selectedProducts}
        showImage={showImage}
      />
    </>
  );
};
