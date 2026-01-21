import { useState } from 'react';
import './select-customer-action-screen.scss';
import { BaseLayout } from '../../layout';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import {
  CustomersList,
  HeaderCard,
  useScroll,
  useSelectCustomerList,
} from '@zonofi/seller-hub';
import { CustomerData } from '@zonofi/zono-money-store';

export type SelectCustomerListAction = 'null' | 'send-ledger';

interface SelectCustomerListActionScreenProps {
  title?: string;
  type?: SelectCustomerListAction;
  onSelectCustomer?: (customer: any) => void;
}

export const SelectCustomerListActionScreen: React.FC<
  SelectCustomerListActionScreenProps
> = ({ title = 'Select Customers', type = 'null', onSelectCustomer }) => {
  const [showSearch, setShowSearch] = useState(false);
  const [selectedItems, setSelectedItems] = useState<any>();

  const { customerData, lastItemRef, onScroll, isloading, isEndOfList } =
    useSelectCustomerList();

  const { handleTouchEnd, handleTouchMove, handleTouchStart, scrollRef } =
    useScroll();

  const onCustomerSelect = (item: CustomerData) => {
    if (onSelectCustomer) onSelectCustomer(item);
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
          subtitle={`Select a customer to ${type.split('-').join(' ')}`}
        />
        <CustomersList
          customerData={customerData}
          onCheckboxToggle={setSelectedItems}
          onCustomerSelect={onCustomerSelect}
          selectionMode={['send-ledger'].includes(type) ? 'null' : 'single'}
          selectedItem={selectedItems}
          lastItemRef={lastItemRef}
          isEndOfList={isEndOfList}
          isloading={isloading}
        />
      </div>
    </BaseLayout>
  );
};
