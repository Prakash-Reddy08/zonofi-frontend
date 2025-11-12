import React from 'react';
import './pricing-screen.scss';
import { BaseLayout } from '../../layout';
import {
  SVGS,
  EmptyStateView,
  CustomerCard,
  SpinnerLoader,
  CommonButton,
  usePricingData,
  PricingType,
  SELLER_WEBAPP_ROUTES,
  HeaderCard,
  CustomerSkeleton,
  EndListView,
  useScroll,
} from '@zonofi/seller-hub';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import { isEmpty } from 'lodash';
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

          {isLoading ? (
            <CustomerSkeleton className="pricing-skeleton-view" />
          ) : (
            <div
              className={`customer-list-container ${
                selectedItems ? 'with-padding-bottom' : ''
              }`}
            >
              {isEmpty(customerOrCfaData) ? (
                <EmptyStateView
                  imageSrc={SVGS.NoCustomer}
                  message={texts.emptyStateMessage}
                />
              ) : (
                <>
                  {showSearch &&
                    typeof debouncedSearchValue === 'string' &&
                    debouncedSearchValue?.length > 0 && (
                      <span className="customer-list-container--search-results font-regular">
                        {customerOrCfaData?.length} result
                        {customerOrCfaData?.length > 1 ? 's' : ''} found for "
                        <span className="font-semibold">
                          {debouncedSearchValue}
                        </span>
                        "
                      </span>
                    )}
                  {customerOrCfaData.map((item, index) => (
                    <CustomerCard
                      key={item.id}
                      customer={item}
                      onCheckboxToggle={onCustomerSelect}
                      onCustomerSelect={onCustomerSelect}
                      isFirst={index === 0}
                      isLast={index === customerOrCfaData.length - 1}
                      selectionMode="single"
                      selectedItem={selectedItems?.id === item.id}
                      titleKey="companyName"
                      fallbackKeys={['supplierName']}
                      showCountryCode={pricingType === PricingType.CFA}
                    />
                  ))}
                  <div ref={lastItemRef} className="pricing-last-item" />
                  {!isEndOfList && <SpinnerLoader />}
                  {isEndOfList && <EndListView />}
                </>
              )}
            </div>
          )}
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
