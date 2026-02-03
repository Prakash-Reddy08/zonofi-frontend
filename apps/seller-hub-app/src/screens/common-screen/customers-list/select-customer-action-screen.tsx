import { useState } from 'react';
import './select-customer-action-screen.scss';
import { BaseLayout } from '../../layout';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import {
  CustomerListActionType,
  CustomersList,
  HeaderCard,
  SelectionModeType,
  useSelectCustomerList,
} from '@zonofi/seller-hub';
import { CustomerData } from '@zonofi/zono-money-store';

interface SelectCustomerListActionScreenProps {
  title?: string;
  type?: CustomerListActionType;
  onSelectCustomer?: (customer: any) => void;
}

export const SelectCustomerListActionScreen: React.FC<
  SelectCustomerListActionScreenProps
> = ({
  title = 'Select Customers',
  type = CustomerListActionType.NO_TYPE,
  onSelectCustomer,
}) => {
  const [showSearch, setShowSearch] = useState(false);
  const [selectedItems, setSelectedItems] = useState<any>();

  const { customerData, lastItemRef, onScroll, isloading, isEndOfList } =
    useSelectCustomerList();

  const onCustomerSelect = (item: CustomerData) => {
    if (onSelectCustomer) onSelectCustomer(item);
    else {
      setSelectedItems(item);
    }
  };

  const getSelectionModeByAction = (
    type: CustomerListActionType
  ): SelectionModeType => {
    switch (type) {
      case CustomerListActionType.CREATE_ORDER:
      case CustomerListActionType.SEND_LEDGER:
        return 'null';
      case CustomerListActionType.COLLECT_PAYMENT:
        return 'single';
      case CustomerListActionType.NO_TYPE:
      default:
        return 'null';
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
      screenProps={{ onScroll }}
    >
      <div
        className={`select-customer-list-container ${
          selectedItems ? 'with-padding-bottom' : ''
        }`}
      >
        <HeaderCard
          title={'SELECT A CUSTOMER'}
          subtitle={`Select a customer to ${type.split('-').join(' ')}`}
        />
        <CustomersList
          customerData={customerData}
          onCheckboxToggle={setSelectedItems}
          onCustomerSelect={onCustomerSelect}
          selectionMode={getSelectionModeByAction(type)}
          selectedItem={selectedItems}
          lastItemRef={lastItemRef}
          isEndOfList={isEndOfList}
          isloading={isloading}
        />
      </div>
    </BaseLayout>
  );
};
