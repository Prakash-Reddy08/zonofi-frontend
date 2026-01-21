import React from 'react';
import './pricing-screen.scss';
import { BaseLayout } from '../../layout';
import {
  CommonButton,
  usePricingData,
  PricingType,
  SELLER_WEBAPP_ROUTES,
  HeaderCard,
  useScroll,
  CustomersList,
} from '@zonofi/seller-hub';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  dispatch,
  updateExtraDetails,
  updateSearchKey,
} from '@zonofi/zono-money-store';

export const PricingScreen: React.FC = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const {
    customerOrCfaData,
    selectedItems,
    texts,
    showSearch,
    isLoading,
    lastItemRef,
    pricingType,
    onCustomerSelect,
    onScroll,
    setShowSearch,
    debouncedSearchValue,
    isEndOfList,
  } = usePricingData(pathname);

  const { scrollRef, handleTouchStart, handleTouchMove, handleTouchEnd } =
    useScroll();

  return (
    <>
      <BaseLayout
        headerProps={{
          title: texts.title,
          rightIcons: [
            {
              icon: <SearchIcon color="#fff" />,
              onPress: () => setShowSearch((prev) => !prev),
            },
          ],
          search: {
            enabled: showSearch,
            onSearchAction: () => setShowSearch((prev) => !prev),
            placeholderText: texts.searchPlaceholder,
          },
        }}
        screenProps={{ disableScroll: true }}
      >
        <div
          className="customer-pricing-container"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          ref={scrollRef}
          onScroll={onScroll}
        >
          <HeaderCard
            title={texts.selectHeading}
            subtitle={texts.selectSubHeading}
          />
          <CustomersList
            customerData={customerOrCfaData}
            selectedItem={selectedItems}
            lastItemRef={lastItemRef}
            onCheckboxToggle={onCustomerSelect}
            onCustomerSelect={onCustomerSelect}
            isEndOfList={isEndOfList}
            showSearch={showSearch}
            searchKey={
              typeof debouncedSearchValue === 'string'
                ? debouncedSearchValue
                : ''
            }
            selectionMode="single"
          />
        </div>
      </BaseLayout>
      {selectedItems && (
        <div className="customer-pricing-button-view">
          <CommonButton
            text="Next"
            onPress={() => {
              if (pricingType === PricingType.CUSTOMER) {
                dispatch(
                  updateExtraDetails({
                    customerId: selectedItems.id,
                    customerName: selectedItems?.companyName,
                  })
                );
                dispatch(updateSearchKey(''));
                navigate(
                  `${SELLER_WEBAPP_ROUTES.CUSTOMER_PRICING_PRODUCTS}/${selectedItems?.id}`
                );
              }
            }}
            loading={false}
          />
        </div>
      )}
    </>
  );
};
