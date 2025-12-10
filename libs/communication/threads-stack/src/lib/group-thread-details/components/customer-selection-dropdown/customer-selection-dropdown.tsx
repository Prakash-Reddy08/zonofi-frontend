import React, { useMemo, useState } from 'react';
import { SHARED_SVGS } from '@zonofi/shared';
import './customer-selection-dropdown.scss';
import { useCustomerSelectionDropdown } from './use-customer-selection-dropdown';
import { Avatar } from '@zonofi/chats-web';
import { splitPhoneNumber } from '@zonofi/common';
import { SelectedCustomer } from '../../hooks';
import { CustomerData } from '@zonofi/seller-rtk-store';

interface CustomerSelectionDropdownProps {
  onSelect: (customer: SelectedCustomer) => void;
  selectedCustomer: SelectedCustomer | null;
  setSelectedCustomer: (customer: SelectedCustomer) => void;
  taggedCustomerId: string;
}

export const CustomerSelectionDropdown: React.FC<
  CustomerSelectionDropdownProps
> = ({ onSelect, selectedCustomer, setSelectedCustomer, taggedCustomerId }) => {
  const {
    closeDropdown,
    customerListContainerRef,
    customers,
    dropdownRef,
    inputRef,
    isDropdownOpen,
    searchTerm,
    setIsDropdownOpen,
    setSearchTerm,
    totalCustomers,
  } = useCustomerSelectionDropdown({ setSelectedCustomer, taggedCustomerId });

  const phoneObject = useMemo(
    () => splitPhoneNumber(selectedCustomer?.phone || ''),
    [selectedCustomer?.phone]
  );

  return (
    <div className="customer-selection-dropdown" ref={dropdownRef}>
      <span className="customer-selection-dropdown-title primary-font-regular">
        Tag Customer{' '}
        <span className="customer-selection-dropdown-title-required">*</span>
      </span>
      <div
        className={`customer-selection-dropdown-trigger ${isDropdownOpen ? 'dropdown-open' : ''}`}
        onClick={() => {
          setIsDropdownOpen(!isDropdownOpen);
        }}
      >
        {selectedCustomer && !isDropdownOpen ? (
          <span className="customer-selection-dropdown-trigger-selected-customer primary-font-regular">
            {selectedCustomer.name} • {phoneObject.dialCode} {phoneObject.phone}
          </span>
        ) : (
          <input
            ref={inputRef}
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search customers"
            className="customer-selection-dropdown-trigger-input primary-font-regular"
          />
        )}
        <img
          src={SHARED_SVGS.ArrowUpNew}
          alt="arrow-down"
          className={`customer-selection-dropdown-trigger-arrow ${isDropdownOpen ? 'open-arrow' : ''}`}
        />
      </div>
      <div
        className={`customer-selection-dropdown-content ${isDropdownOpen ? 'open' : 'closed'}`}
        ref={customerListContainerRef}
      >
        {customers.map((customer, index) => {
          const phoneObject = splitPhoneNumber(customer.phone || '');
          const isLastItem = index === totalCustomers - 1;
          const fullPhoneNumber = `${phoneObject.dialCode || ''} ${phoneObject.phone}`;

          return (
            <CustomerItem
              key={customer.id}
              customer={customer}
              phoneObject={phoneObject}
              fullPhoneNumber={fullPhoneNumber}
              isLastItem={isLastItem}
              isSelected={customer.id === selectedCustomer?.id}
              onSelect={() => {
                onSelect?.({
                  id: customer.id,
                  name: customer.name || '',
                  phone: customer.phone || '',
                });
                closeDropdown();
              }}
            />
          );
        })}
      </div>
    </div>
  );
};

interface CustomerItemProps {
  customer: CustomerData;
  phoneObject: ReturnType<typeof splitPhoneNumber>;
  fullPhoneNumber: string;
  isLastItem: boolean;
  isSelected: boolean;
  onSelect: () => void;
}

const CustomerItem: React.FC<CustomerItemProps> = ({
  customer,
  phoneObject,
  fullPhoneNumber,
  isLastItem,
  isSelected,
  onSelect,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(fullPhoneNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div
      className={`customer-selection-dropdown-content-item ${isSelected ? 'selected' : ''}`}
      onClick={onSelect}
      style={{
        borderBottom: isLastItem ? 'none' : '1px solid #f0f0f0',
      }}
    >
      <div className="customer-selection-dropdown-content-item-avatar">
        <Avatar id={customer.id} title={customer.name || ''} size={'mini'} />
      </div>
      <div className="customer-selection-dropdown-content-item-info">
        <span className="customer-name primary-font-regular">
          {customer.name}
        </span>
        <div className="customer-phone-container">
          <span className="customer-phone primary-font-regular">
            {phoneObject.dialCode || ''} {phoneObject.phone}
          </span>
          <div className="customer-phone-copy-wrapper">
            {copied ? (
              <div className="customer-phone-copy-success">
                <img
                  src={SHARED_SVGS.SuccessTick}
                  alt="copied"
                  className="customer-phone-copy-success-icon"
                />
                <span className="customer-phone-copy-success-text">
                  Copied!
                </span>
              </div>
            ) : (
              <img
                src={SHARED_SVGS.CopyIcon}
                alt="copy"
                className="customer-phone-copy-icon"
                onClick={handleCopy}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
