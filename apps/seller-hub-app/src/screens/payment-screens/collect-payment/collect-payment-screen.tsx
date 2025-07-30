import { useCallback, useEffect, useMemo, useState } from 'react';
import './collect-payment-screen.scss';
import { BaseLayout } from '../../../layout';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import {
  clearCollectPaymentSuccess,
  clearEditPaymentDetails,
  CustomerData,
  dispatch,
  getCollectPaymentSuccess,
  getCustomerInvite,
  getSearchKey,
  getSellerWorkspaceId,
  updatePaymentCustomerInfo,
  useAppSelector,
  useLazyGetCustomerListQuery,
} from '@zonofi/zono-money-store';
import { debounce, isEmpty } from 'lodash';
import {
  CommonButton,
  CustomerCard,
  EmptyStateView,
  onClickBackToWhatsapp,
  PaymentHeaderCard,
  SELLER_WEBAPP_ROUTES,
  SpinnerLoader,
  SuccessModal,
  SVGS,
  usePaginatedList,
  View,
} from '@zonofi/seller-hub';
import { useNavigate } from 'react-router-dom';

export const CollectPaymentsScreen: React.FC = () => {
  const navigate = useNavigate();
  const [showSearch, setShowSearch] = useState(false);
  const [debouncedSearchValue, setDebouncedSearchValue] = useState<string>();
  const [selectedItems, setSelectedItems] = useState<any>();

  const sellerWorkspaceId = useAppSelector(getSellerWorkspaceId);
  const searchKey = useAppSelector(getSearchKey);
  const collectPaymentSuccess = useAppSelector(getCollectPaymentSuccess);
  const inviteDetails = useAppSelector(getCustomerInvite);
  const { seller, waConfig } = inviteDetails;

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
  }, [searchKey, debouncedFunction]);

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
    data: customerData,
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

  const onCustomerSelect = (item: CustomerData) => {
    setSelectedItems(item);
  };

  const onWhatsAppPress = () => {
    onClickBackToWhatsapp({
      whatsappPhoneNo: waConfig?.whatsappPhoneNo,
      workspaceId: seller?.workspaceId,
    });
  };

  return (
    <BaseLayout
      headerProps={{
        title: 'Collect Payments',
        rightIcons: [
          {
            icon: <SearchIcon color="#ffffff" />,
            onPress: () => setShowSearch(true),
          },
        ],
        showSearch,
        placeholderText: 'Search for Customer',
        onSearchLeft: () => {
          setShowSearch(false);
        },
      }}
      screenProps={{ onScroll }}
    >
      <View
        className={`collect-payment-container ${
          selectedItems ? 'with-padding-bottom' : ''
        }`}
      >
        <PaymentHeaderCard
          title={'SELECT A CUSTOMER'}
          subtitle={'Select a customer to send payment request'}
        />

        <View className="collect-payment-customer-container">
          {isEmpty(customerData) && (
            <EmptyStateView imageSrc={SVGS.NoCustomer} message={''} />
          )}
          {customerData.map((item, index) => (
            <CustomerCard
              key={item.id}
              customer={item}
              onCheckboxToggle={onCustomerSelect}
              onCustomerSelect={onCustomerSelect}
              isFirst={index === 0}
              isLast={index === customerData.length - 1}
              selectionMode="single"
              selectedItem={selectedItems?.id === item.id}
              titleKey="companyName"
              fallbackKeys={['supplierName']}
            />
          ))}
          <View ref={lastItemRef} />
          {pageNo > 1 && isPageLoading && <SpinnerLoader />}
        </View>

        {selectedItems && (
          <View className="collect-payment-button-view">
            <CommonButton
              text="Next"
              onPress={() => {
                dispatch(
                  updatePaymentCustomerInfo({
                    customerName: selectedItems?.companyName,
                    inviteId: selectedItems?.id,
                  })
                );
                dispatch(clearEditPaymentDetails());
                navigate(SELLER_WEBAPP_ROUTES.EDIT_PAYMENTS);
              }}
              loading={false}
            />
          </View>
        )}
      </View>
      <SuccessModal
        open={collectPaymentSuccess?.showSuccess}
        onClose={() => dispatch(clearCollectPaymentSuccess())}
        message={'Payment Collected Successfully!'}
        description={`Payment of ₹${collectPaymentSuccess?.amount} via ${collectPaymentSuccess?.mode} has been collected from ${collectPaymentSuccess?.customerName}`}
        showShareButton={false}
        onMainTextPress={onWhatsAppPress}
        mainText="Go to WhatsApp"
      />
    </BaseLayout>
  );
};
