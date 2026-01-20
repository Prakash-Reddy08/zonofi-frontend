import { useState } from 'react';
import './select-customer-action-screen.scss';
import { BaseLayout, ScreenWrapper } from '../../layout';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import {
  CustomerSkeleton,
  CustomersList,
  HeaderCard,
  SELLER_WEBAPP_ROUTES,
  useScroll,
  useSelectCustomerList,
} from '@zonofi/seller-hub';
import { useNavigate } from 'react-router-dom';
import {
  CustomerData,
  dispatch,
  updateExtraDetails,
} from '@zonofi/zono-money-store';

export const SelectCustomerListActionScreen: React.FC<{
  title?: string;
  sendLedger?: boolean;
  onSelectCustomer?: (customer: any) => void;
}> = ({ title = 'Select Customers', sendLedger = false, onSelectCustomer }) => {
  const navigate = useNavigate();

  const [showSearch, setShowSearch] = useState(false);
  const [selectedItems, setSelectedItems] = useState<any>();

  const { customerData, lastItemRef, onScroll, isloading, isEndOfList } =
    useSelectCustomerList();

  const { handleTouchEnd, handleTouchMove, handleTouchStart, scrollRef } =
    useScroll();

  const onCustomerSelect = (item: CustomerData) => {
    if (sendLedger) {
      dispatch(
        updateExtraDetails({
          customerId: item?.id,
          customerName: item?.name ?? item?.companyName ?? '',
          mobile: item?.mobile ?? '',
        })
      );
      navigate(
        SELLER_WEBAPP_ROUTES.LEDGER_LIST.replace(':customerId', item?.id)
      );
    } else if (onSelectCustomer) onSelectCustomer;
    else {
      setSelectedItems(item);
    }
  };

  return (
    <BaseLayout
      headerProps={{
        title: title,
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
      screenProps={{ disableScroll: true }}
    >
      <div
        className={`select-customer-list-container ${
          selectedItems ? 'with-padding-bottom' : ''
        }`}
        onScroll={onScroll}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        ref={scrollRef}
      >
        <HeaderCard
          title={'SELECT A CUSTOMER'}
          subtitle={'Select a customer to view ledger'}
        />
        <CustomersList
          customerData={customerData}
          onCheckboxToggle={setSelectedItems}
          onCustomerSelect={onCustomerSelect}
          selectionMode={sendLedger ? 'null' : 'single'}
          selectedItem={selectedItems}
          lastItemRef={lastItemRef}
          isEndOfList={isEndOfList}
          isloading={isloading}
        />
      </div>
    </BaseLayout>
  );
};
