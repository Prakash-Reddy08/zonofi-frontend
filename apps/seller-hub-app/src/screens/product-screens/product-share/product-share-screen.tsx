import React from 'react';
import {
  FilterButton,
  ProductFilters,
  ProductList,
  useProductList,
  View,
  Text,
  SELLER_WEBAPP_SHARE_ROUTES,
} from '@zonofi/seller-hub';
import { BaseLayout } from '../../../layout';
import {
  ProductCardVariant,
  FilterRoute,
  CategoryTreeItem,
  dispatch,
  updateSelectedProducts,
  clearExtraDetails,
} from '@zonofi/zono-money-store';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import { ReactComponent as RightArrow } from '@zonofi/svg-icons/arrow_right.svg';
import './product-share-screen.scss';
import { useNavigate } from 'react-router-dom';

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

  const navigate = useNavigate();
  return (
    <>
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
        />
      </BaseLayout>

      {selectedProducts && selectedProducts?.size > 0 && (
        <View
          className="view-selected-items-button"
          onPress={() => {
            dispatch(
              updateSelectedProducts(
                productsData?.filter((i) => selectedProducts?.has(i?.id)) || []
              )
            );
            dispatch(clearExtraDetails());
            navigate(SELLER_WEBAPP_SHARE_ROUTES.VIEW_SELECTED_PRODUCTS);
          }}
        >
          {showImage && (
            <View className="view-selected-items-button-icons">
              {productsData
                ?.filter((i) => selectedProducts?.has(i?.id))
                ?.slice(0, 3)
                ?.map((i, idx) => (
                  <View
                    className="view-selected-items-button-icons-icon"
                    key={i?.productVariantId}
                    style={{
                      marginLeft: idx === 0 ? 0 : '-16px',
                      zIndex: idx,
                    }}
                  >
                    <img
                      src={i?.assets?.[0]?.redirectUrl}
                      alt="selected-icon"
                    />
                  </View>
                ))}
            </View>
          )}
          <View className="view-selected-items-button-container">
            <Text className="view-selected-items-button-container-text font-semibold">
              Share Selected
            </Text>
            <Text className="view-selected-items-button-container-sub-text font-semibold">{`${
              selectedProducts?.size
            } item${selectedProducts?.size > 1 ? 's' : ''}`}</Text>
          </View>
          <View className="view-selected-items-button-arrow">
            <RightArrow
              color="#ffffff"
              className="view-selected-items-button-arrow-icon"
            />
          </View>
        </View>
      )}
    </>
  );
};
