import React from 'react';
import './pricing-screen.scss';
import { BaseLayout } from '../../../layout';
import {
  View,
  Text,
  SVGS,
  ListSkeleton,
  EmptyStateView,
  CustomerCard,
  SpinnerLoader,
  CommonButton,
  usePricingData,
  PricingType,
  SELLER_WEBAPP_ROUTES,
} from '@zonofi/seller-hub';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import { isEmpty } from 'lodash';
import { useLocation, useNavigate } from 'react-router-dom';
import { dispatch, updateOrderDetails } from '@zonofi/zono-money-store';

export const PricingScreen: React.FC = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const {
    customerOrCfaData,
    selectedItems,
    texts,
    showSearch,
    pageNo,
    isLoading,
    isPageLoading,
    lastItemRef,
    pricingType,
    onCustomerSelect,
    onScroll,
    setShowSearch,
  } = usePricingData(pathname);

  return (
    <BaseLayout
      headerProps={{
        title: texts.title,
        rightIcons: [
          {
            icon: <SearchIcon color="#fff" />,
            onPress: () => setShowSearch((prev) => !prev),
          },
        ],
        showSearch,
        onSearchLeft: () => setShowSearch((prev) => !prev),
        placeholderText: texts.searchPlaceholder,
      }}
      screenProps={{ onScroll }}
    >
      <View className="customer-pricing-container">
        <View>
          <Text className="customer-pricing-container--heading font-semibold">
            {texts.selectHeading}
          </Text>
          <Text className="customer-pricing-container--sub-heading font-regular">
            {texts.selectSubHeading}
          </Text>
        </View>

        {isLoading ? (
          <ListSkeleton className="list-skeleton-view" />
        ) : (
          <View
            className={`customer-list-container ${
              selectedItems ? 'with-padding-bottom' : ''
            }`}
          >
            {isEmpty(customerOrCfaData) && (
              <EmptyStateView
                imageSrc={SVGS.NoCustomer}
                message={texts.emptyStateMessage}
              />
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
            <View ref={lastItemRef} />
            {pageNo > 1 && isPageLoading && <SpinnerLoader />}
          </View>
        )}
      </View>

      {selectedItems && (
        <View className="customer-pricing-button-view">
          <CommonButton
            text="Next"
            onPress={() => {
              if (pricingType === PricingType.CUSTOMER) {
                dispatch(
                  updateOrderDetails({
                    customerId: selectedItems.id,
                    customerName: selectedItems?.companyName,
                  })
                );
                navigate(
                  `${SELLER_WEBAPP_ROUTES.CUSTOMER_PRICING_PRODUCTS}/${selectedItems?.id}`
                );
              }
            }}
            loading={false}
          />
        </View>
      )}
    </BaseLayout>
  );
};
