import React from 'react';
import './customer-card.scss';
import {
  ActiveCustomer,
  getSelectedItemIds,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { TouchableOpacity, View, Text } from '../../common';
import { SVGS } from '../../assets';
import { Avatar, Divider } from '../../components';
import { DividerColorVariant } from '../../constants';

interface CustomerCardProps {
  customer: ActiveCustomer;
  onCustomerSelect?: (customer: ActiveCustomer) => void;
  onCheckboxToggle?: (customer: ActiveCustomer) => void;
  isFirst?: boolean;
  isLast?: boolean;
}

export const CustomerCard: React.FC<CustomerCardProps> = ({
  customer,
  onCustomerSelect,
  onCheckboxToggle,
  isFirst = false,
  isLast = false,
}) => {
  const excludedCustomerIds = useAppSelector(getSelectedItemIds);
  const isSelected = excludedCustomerIds?.includes(customer.inviteId);

  return (
    <View
      className={`active-customer-card 
        ${isFirst ? 'first-card' : ''} 
        ${isLast ? 'last-card' : ''}`}
    >
      <View
        className={`active-customer-card-content ${
          isLast ? 'last-card-margin' : ''
        }`}
      >
        <TouchableOpacity
          className="customer-selection"
          onPress={() => onCheckboxToggle?.(customer)}
        >
          <img
            src={isSelected ? SVGS.CircleSelected : SVGS.CircleUnselected}
            width={28}
            height={28}
            alt="checkbox"
          />
          <Avatar
            profileUrl=""
            id={customer?.inviteId}
            title={customer?.customerName ?? 'N/A'}
            size={36}
            style={{ marginLeft: '12px', marginRight: '12px' }}
          />
        </TouchableOpacity>

        <TouchableOpacity
          className="customer-details"
          onPress={() => onCustomerSelect?.(customer)}
        >
          <View>
            <View className="customer-details-card">
              <Text className="customer-details-name font-medium">
                {customer?.customerName ?? 'N/A'}
              </Text>
              {/* <img src={SVGS.ExcludeIcon} style={{ marginLeft: '4px' }} /> */}
            </View>

            <Text className="customer-details-phone font-regular">
              {customer?.phone?.slice(3)}
            </Text>
          </View>
          <img src={SVGS.ArrowLeft} width={20} height={20} alt="arrow" />
        </TouchableOpacity>
      </View>

      {!isLast && (
        <Divider
          className="divider-view"
          colorVariant={DividerColorVariant.PRIMARY}
        />
      )}
    </View>
  );
};
