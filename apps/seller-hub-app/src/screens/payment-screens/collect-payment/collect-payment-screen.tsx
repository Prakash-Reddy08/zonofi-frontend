import { useMemo, useState } from 'react';
import './collect-payment-screen.scss';
import { BaseLayout } from '../../layout';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import {
  clearCollectPaymentSuccess,
  clearEditPaymentDetails,
  dispatch,
  getCollectPaymentSuccess,
  updatePaymentCustomerInfo,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { isEmpty } from 'lodash';
import {
  CommonButton,
  CustomerCard,
  CustomerSkeleton,
  EmptyStateView,
  EndListView,
  HeaderCard,
  SELLER_WEBAPP_ROUTES,
  SpinnerLoader,
  SuccessModal,
  SVGS,
  useCustomerListForPayment,
  View,
} from '@zonofi/seller-hub';
import { useNavigate } from 'react-router-dom';
import { getFormattedAmount } from '@zonofi/common/functions/format-amount';

export const CollectPaymentsScreen: React.FC = () => {
  const navigate = useNavigate();
  const [showSearch, setShowSearch] = useState(false);
  const [selectedItems, setSelectedItems] = useState<any>();

  const collectPaymentSuccess = useAppSelector(getCollectPaymentSuccess);

  const {
    customerData,
    lastItemRef,
    isPageLoading,
    onScroll,
    onWhatsAppPress,
    isloading,
    isEndOfList,
  } = useCustomerListForPayment();

  const successDescription = useMemo(() => {
    return `Payment of ${getFormattedAmount(
      collectPaymentSuccess?.amount,
      true
    )} via ${collectPaymentSuccess?.mode} has been collected from ${
      collectPaymentSuccess?.customerName
    }`;
  }, [collectPaymentSuccess]);

  return (
    <>
      <BaseLayout
        headerProps={{
          title: 'Collect Payment',
          rightIcons: [
            {
              icon: <SearchIcon color="#ffffff" />,
              onPress: () => setShowSearch(true),
            },
          ],
          search: {
            enabled: showSearch,
            placeholderText: 'Search for Customer',
            onSearchAction: () => {
              setShowSearch(false);
            },
          },
        }}
        screenProps={{ onScroll }}
      >
        <View
          className={`collect-payment-container ${
            selectedItems ? 'with-padding-bottom' : ''
          }`}
        >
          <HeaderCard
            title={'SELECT A CUSTOMER'}
            subtitle={'Select a customer to collect payment'}
          />

          {isloading ? (
            <CustomerSkeleton className="collect-skeleton-view" />
          ) : (
            <View className="collect-payment-customer-container">
              {isEmpty(customerData) ? (
                <EmptyStateView imageSrc={SVGS.NoCustomer} message={''} />
              ) : (
                <>
                  {customerData.map((item, index) => (
                    <CustomerCard
                      key={item.id}
                      customer={item}
                      onCheckboxToggle={() => setSelectedItems(item)}
                      onCustomerSelect={() => setSelectedItems(item)}
                      isFirst={index === 0}
                      isLast={index === customerData.length - 1}
                      selectionMode="single"
                      selectedItem={selectedItems?.id === item.id}
                      titleKey="companyName"
                      fallbackKeys={['supplierName']}
                    />
                  ))}
                  <div ref={lastItemRef} className="payment-last-item" />
                  {!isEndOfList && <SpinnerLoader />}
                  {isEndOfList && <EndListView />}
                </>
              )}
            </View>
          )}
        </View>
      </BaseLayout>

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
              navigate(SELLER_WEBAPP_ROUTES.COLLECT_PAYMENT);
            }}
            loading={false}
          />
        </View>
      )}

      <SuccessModal
        open={collectPaymentSuccess?.showSuccess}
        onClose={() => dispatch(clearCollectPaymentSuccess())}
        message={'Payment Collected Successfully!'}
        description={successDescription}
        showShareButton={false}
        onMainTextPress={onWhatsAppPress}
        mainText="Go to WhatsApp"
      />
    </>
  );
};
