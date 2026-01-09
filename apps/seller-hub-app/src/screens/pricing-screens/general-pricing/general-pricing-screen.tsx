import React from 'react';
import './general-pricing-screen.scss';
import {
  CommonButton,
  FilterButton,
  ProductList,
  SELLER_WEBAPP_SHARE_ROUTES,
  ShareProductAction,
  SuccessModal,
  useProductList,
  View,
} from '@zonofi/seller-hub';
import { BaseLayout } from '../../layout';
import {
  CategoryTreeItem,
  dispatch,
  FilterRoute,
  ProductCardVariant,
  updateSelectedProducts,
} from '@zonofi/zono-money-store';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import { ReactComponent as BackArrow } from '@zonofi/svg-icons/back-arrow.svg';
import { ReactComponent as ShareIcon } from '@zonofi/svg-icons/share.svg';
import { useNavigate } from 'react-router-dom';

export const GeneralPricingScreen: React.FC = () => {
  const {
    productsData,
    lastItemRef,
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
    sharing,
    setSharing,
    setSelectedProducts,
    selectedProducts,
    onSelectProduct,
    filterIndex,
    setFilterIndex,
    segmentFilters,
    setSelectedSegment,
    isEndOfList,
    showImage,
  } = useProductList();

  const navigate = useNavigate();

  console.log('selectedProducts :  ', Array.from(selectedProducts));

  return (
    <>
      <BaseLayout
        headerProps={{
          title: 'Global Product Prices',
          layout: {
            usingBaseLayout: !sharing,
          },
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
                    onPress: () => setSharing(true),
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
        screenProps={{ disableScroll: true }}
      >
        <ProductList
          data={productsData}
          onScroll={onScroll}
          lastItemRef={lastItemRef}
          variant={
            sharing
              ? ProductCardVariant.SHARE_PRODUCT
              : ProductCardVariant.EDIT_PRICE
          }
          total={total}
          searchKey={searchKey as string}
          updatedProducts={updatedProducts}
          onUpdatePrice={onUpdatePrice}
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
      {Object.keys(updatedProducts).length > 0 && (
        <View className="save-general-prices-button">
          <CommonButton
            text="Save Prices"
            onPress={onSavePrices}
            loading={updateLoading}
            spinnerColor={'white'}
          />
        </View>
      )}
      <ShareProductAction
        selectedProducts={selectedProducts}
        productsData={productsData}
        showImage={showImage}
      />
      <SuccessModal
        open={successState}
        onShare={() =>
          navigate(SELLER_WEBAPP_SHARE_ROUTES.VIEW_SELECTED_PRODUCTS)
        }
        onClose={() => setSuccessState(false)}
        message={'Pricing Updated Successfully!'}
        description={'Pricing for your products had been updated successfully'}
      />
    </>
  );
};
