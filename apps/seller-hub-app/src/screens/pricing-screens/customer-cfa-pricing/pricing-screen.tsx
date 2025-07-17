import React, { useCallback, useEffect, useMemo, useState } from 'react';
import './pricing-screen.scss';
import { BaseLayout } from '../../../layout';
import {
  View,
  Text,
  usePaginatedList,
  ListSkeleton,
  EmptyStateView,
  SVGS,
  CustomerCard,
  SpinnerLoader,
  CommonButton,
  PricingType,
} from '@zonofi/seller-hub';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import {
  CustomerData,
  getSearchKey,
  getSellerWorkspaceId,
  useAppSelector,
  useLazyGetCustomerListQuery,
} from '@zonofi/zono-money-store';
import { debounce, isEmpty } from 'lodash';
import { useLocation } from 'react-router-dom';

export const PricingScreen: React.FC = () => {
  const { pathname } = useLocation();
  const [showSearch, setShowSearch] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerData>();
  const [debouncedSearchValue, setDebouncedSearchValue] = useState<string>();

  const pricingType = pathname.includes(PricingType.CFA)
    ? PricingType.CFA
    : PricingType.CUSTOMER;

  const sellerWorkspaceId = useAppSelector(getSellerWorkspaceId);
  const searchKey = useAppSelector(getSearchKey);

  const [getCustomerListApi, customerListApiResponse] =
    useLazyGetCustomerListQuery();

  const debouncedFunction = useMemo(
    () =>
      debounce((value: string) => {
        setDebouncedSearchValue(value);
      }, 500),
    []
  );

  useEffect(() => {
    debouncedFunction(searchKey);
  }, [searchKey]);

  const fetchCustomers = useCallback(
    (params: { pageNo: number; pageSize: number }) => {
      getCustomerListApi({
        workspaceId: sellerWorkspaceId,
        ...(debouncedSearchValue ? { searchKey: debouncedSearchValue } : {}),
        ...params,
      });
    },
    [debouncedSearchValue]
  );

  const memoizedCustomerData = useMemo(() => {
    return customerListApiResponse?.data?.customers ?? [];
  }, [customerListApiResponse?.data?.customers]);

  const {
    data: customersData,
    pageNo,
    lastItemRef,
    isPageLoading,
    onScroll,
  } = usePaginatedList<CustomerData>({
    fetchDataApiCall: fetchCustomers,
    apiResponseData: memoizedCustomerData,
    isLoading: customerListApiResponse.isLoading,
    uniqueKey: 'id',
    dependencies: [debouncedSearchValue],
    isError: customerListApiResponse.isError,
  });

  const onCustomerSelect = (customer: CustomerData) => {
    setSelectedCustomer(customer);
  };

  return (
    <BaseLayout
      headerProps={{
        title:
          pricingType === PricingType.CFA ? 'CFA Pricing' : 'Customer Pricing',
        rightIcons: [
          {
            icon: <SearchIcon color="#fff" />,
            onPress: () => setShowSearch((prev) => !prev),
          },
        ],
        showSearch,
        onSearchLeft: () => setShowSearch((prev) => !prev),
        placeholderText: 'Search by customer name',
      }}
      screenProps={{ onScroll }}
    >
      <View className="customer-pricing-container">
        <View>
          <Text className="customer-pricing-container--heading font-semibold">
            {'SELECT A CUSTOMER'}
          </Text>
          <Text className="customer-pricing-container--sub-heading font-regular">
            {'Select a customer to view and edit assigned products and prices'}
          </Text>
        </View>

        {pageNo === 1 &&
        (customerListApiResponse?.isUninitialized ||
          customerListApiResponse?.isLoading) ? (
          <ListSkeleton />
        ) : (
          <View
            className={`customer-list-container ${
              selectedCustomer ? 'with-padding-bottom' : ''
            }`}
          >
            {isEmpty(customersData) && (
              <EmptyStateView
                imageSrc={SVGS.NoCustomer}
                message="No Customers Found"
              />
            )}
            {customersData.map((customer, index) => (
              <CustomerCard
                key={customer.id}
                customer={customer}
                onCheckboxToggle={onCustomerSelect}
                onCustomerSelect={onCustomerSelect}
                isFirst={index === 0}
                isLast={index === customersData.length - 1}
                selectionMode="single"
                selectedItem={selectedCustomer?.id === customer.id}
              />
            ))}
            <View ref={lastItemRef} />
            {pageNo > 1 && isPageLoading && <SpinnerLoader />}
          </View>
        )}
      </View>

      {selectedCustomer && (
        <View className="customer-pricing-button-view">
          <CommonButton text="Next" onPress={() => {}} loading={false} />
        </View>
      )}
    </BaseLayout>
  );
};
