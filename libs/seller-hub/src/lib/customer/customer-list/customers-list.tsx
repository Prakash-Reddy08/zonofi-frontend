import { isEmpty } from 'lodash';
import { View } from '../../common';
import {
  CustomerSkeleton,
  EmptyStateView,
  EndListView,
  SpinnerLoader,
} from '../../components';
import React, { MutableRefObject } from 'react';
import { SVGS } from '../../assets';
import { CustomerCard } from './customer-card';
import './customer-list.scss';
import { SelectionModeType } from '../../constants';

interface CustomersListProps {
  isloading?: boolean;
  customerData: any[];
  onCustomerSelect?: (customer: any) => void;
  onCheckboxToggle?: (customer: any) => void;
  selectedItem?: any;
  lastItemRef: MutableRefObject<HTMLDivElement | null>;
  isEndOfList?: boolean;
  showSearch?: boolean;
  searchKey?: string;
  selectionMode?: SelectionModeType;
}

export const CustomersList: React.FC<CustomersListProps> = ({
  isloading = false,
  customerData = [],
  onCustomerSelect,
  onCheckboxToggle,
  selectedItem,
  lastItemRef,
  isEndOfList = false,
  showSearch = false,
  searchKey = '',
  selectionMode,
}) => {
  return isloading ? (
    <CustomerSkeleton className="customer-list-skeleton-view" />
  ) : (
    <View className="customer-list-container">
      {isEmpty(customerData) ? (
        <EmptyStateView imageSrc={SVGS.NoCustomer} message={''} />
      ) : (
        <>
          {showSearch && searchKey?.length > 0 && (
            <span className="customer-list-container--search-results font-regular">
              {customerData?.length} result
              {customerData?.length > 1 ? 's' : ''} found for "
              <span className="font-semibold">{searchKey}</span>"
            </span>
          )}{' '}
          {customerData.map((item, index) => (
            <CustomerCard
              key={item.id}
              customer={item}
              onCheckboxToggle={onCheckboxToggle}
              onCustomerSelect={onCustomerSelect}
              isFirst={index === 0}
              isLast={index === customerData.length - 1}
              selectionMode={selectionMode}
              selectedItem={selectedItem?.id === item.id}
              titleKey="companyName"
              fallbackKeys={['customerName', 'supplierName']}
            />
          ))}
          <div ref={lastItemRef} className="customer-last-item" />
          {!isEndOfList && <SpinnerLoader />}
          {isEndOfList && <EndListView />}
        </>
      )}
    </View>
  );
};
