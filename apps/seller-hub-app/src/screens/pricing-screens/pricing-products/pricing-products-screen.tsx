import React from 'react';
import './pricing-products-screen.scss';
import {
  FilterButton,
  useProductByCustomerList,
  ProductList,
  CommonButton,
  SuccessModal,
  SELLER_WEBAPP_SHARE_ROUTES,
  View,
  ProductFilters,
} from '@zonofi/seller-hub';
import '../general-pricing/general-pricing-screen.scss';
import { ScreenWrapper } from '../../../layout';
import { useNavigate } from 'react-router-dom';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import { ReactComponent as BackArrow } from '@zonofi/svg-icons/back-arrow.svg';
import {
  CategoryTreeItem,
  FilterRoute,
  getExtraDetails,
  ProductCardVariant,
  useAppSelector,
} from '@zonofi/zono-money-store';

export const PricingProductScreen: React.FC = () => {
  const navigate = useNavigate();

  const { customerId, customerName } = useAppSelector(getExtraDetails);

  const {
    productsData,
    lastItemRef,
    categoryTree,
    total,
    onSearchCancel,
    setSelectedCategories,
    searchKey,
    onScroll,
    isLoading,
    showFilter,
    setShowFilter,
    setShowSearch,
    showSearch,
    updatedProducts,
    onUpdatePrice,
    onSaveCustomerPrices,
    successState,
    setSuccessState,
    priceLoading,
    segmentFilters,
    setSelectedSegment,
    isEndOfList,
  } = useProductByCustomerList();

  return (
    <>
      <ScreenWrapper
        headerProps={{
          title: 'Customer Pricing',
          subtitle: customerName,
          leftIcon: {
            icon: <BackArrow color="#ffffff" />,
            onPress: () => navigate(-1),
          },
          search: {
            enabled: showSearch,
            placeholderText: 'Search for Products',
            onSearchAction: () => {
              setShowSearch(false);
              onSearchCancel();
            },
          },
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
        }}
        chipFilters={
          <ProductFilters
            segments={segmentFilters}
            categories={categoryTree as CategoryTreeItem}
            updateSelectedCategories={setSelectedCategories}
            updateSelectedSegments={setSelectedSegment}
          />
        }
      >
        <ProductList
          data={productsData}
          lastItemRef={lastItemRef}
          onScroll={onScroll}
          variant={ProductCardVariant.EDIT_PRICE}
          total={total}
          searchKey={searchKey as string}
          isLoading={isLoading}
          setShowFilter={setShowFilter}
          showFilter={showFilter}
          updatedProducts={updatedProducts}
          onUpdatePrice={onUpdatePrice}
          isEndOfList={isEndOfList}
        />
      </ScreenWrapper>
      {Object.keys(updatedProducts).length > 0 && (
        <View className="save-product-prices-button">
          <CommonButton
            text="Save Prices"
            onPress={() => onSaveCustomerPrices(customerId)}
            loading={priceLoading}
            spinnerColor={'white'}
          />
        </View>
      )}
      <SuccessModal
        open={successState}
        onClose={() => {
          setSuccessState(false);
        }}
        message={'Pricing Updated Successfully!'}
        description={`Pricing has been updated for the customer “${customerName}” successfully`}
        onShare={() =>
          navigate(SELLER_WEBAPP_SHARE_ROUTES.VIEW_SELECTED_PRODUCTS)
        }
      />
    </>
  );
};
