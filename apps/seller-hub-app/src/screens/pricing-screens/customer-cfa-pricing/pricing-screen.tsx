import React, { useCallback, useEffect, useMemo, useState } from 'react';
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
  PricingType,
  usePaginatedList,
} from '@zonofi/seller-hub';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import {
  CfaData,
  CustomerData,
  getSearchKey,
  useAppSelector,
  getSellerWorkspaceId,
  useLazyGetCfaListQuery,
  useLazyGetCustomerListQuery,
} from '@zonofi/zono-money-store';
import { debounce, isEmpty } from 'lodash';
import { useLocation } from 'react-router-dom';

export const PricingScreen: React.FC = () => {
  const { pathname } = useLocation();
  const [showSearch, setShowSearch] = useState(false);
  const [selectedItems, setSelectedItems] = useState<CustomerData>();
  const [debouncedSearchValue, setDebouncedSearchValue] = useState<string>();

  const pricingType = pathname.includes(PricingType.CFA)
    ? PricingType.CFA
    : PricingType.CUSTOMER;

  const sellerWorkspaceId = useAppSelector(getSellerWorkspaceId);
  const searchKey = useAppSelector(getSearchKey);

  const [getCustomerListApi, customerListApiResponse] =
    useLazyGetCustomerListQuery();
  const [getCfaListApi, cfaListApiResponse] = useLazyGetCfaListQuery();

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

  const fetchCustomersOrCfas = useCallback(
    (params: { pageNo: number; pageSize: number }) => {
      if (pricingType === PricingType.CFA) {
        getCfaListApi({
          workspaceId: sellerWorkspaceId,
          ...(debouncedSearchValue ? { searchKey: debouncedSearchValue } : {}),
          ...params,
        });
      } else if (pricingType === PricingType.CUSTOMER) {
        getCustomerListApi({
          workspaceId: sellerWorkspaceId,
          ...(debouncedSearchValue ? { searchKey: debouncedSearchValue } : {}),
          ...params,
        });
      }
    },
    [debouncedSearchValue, pricingType]
  );

  const memoizedCustomerData = useMemo(() => {
    return customerListApiResponse?.data?.customers ?? [];
  }, [customerListApiResponse?.data?.customers]);

  const memoizedCfaData = useMemo(() => {
    return cfaListApiResponse?.data?.cfas ?? [];
  }, [cfaListApiResponse?.data?.cfas]);

  const {
    data: customerOrCfaData,
    pageNo,
    lastItemRef,
    isPageLoading,
    onScroll,
  } = usePaginatedList<CustomerData | CfaData>({
    fetchDataApiCall: fetchCustomersOrCfas,
    apiResponseData:
      pricingType === PricingType.CFA ? memoizedCfaData : memoizedCustomerData,
    isLoading:
      pricingType === PricingType.CFA
        ? cfaListApiResponse.isLoading
        : customerListApiResponse.isLoading,
    uniqueKey: 'id',
    dependencies: [debouncedSearchValue, pricingType],
    isError:
      pricingType === PricingType.CFA
        ? cfaListApiResponse.isError
        : customerListApiResponse.isError,
  });

  const onCustomerSelect = (customer: CustomerData) => {
    setSelectedItems(customer);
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
        (customerListApiResponse?.isLoading ||
          cfaListApiResponse?.isLoading) ? (
          <ListSkeleton />
        ) : (
          <View
            className={`customer-list-container ${
              selectedItems ? 'with-padding-bottom' : ''
            }`}
          >
            {isEmpty(customerOrCfaData) && (
              <EmptyStateView
                imageSrc={SVGS.NoCustomer}
                message="No Customers Found"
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
              />
            ))}
            <View ref={lastItemRef} />
            {pageNo > 1 && isPageLoading && <SpinnerLoader />}
          </View>
        )}
      </View>

      {selectedItems && (
        <View className="customer-pricing-button-view">
          <CommonButton text="Next" onPress={() => {}} loading={false} />
        </View>
      )}
    </BaseLayout>
  );
};
