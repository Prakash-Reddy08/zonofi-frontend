import React from 'react';
import './customer-card.scss';
import { getSelectedItemIds, useAppSelector } from '@zonofi/zono-money-store';
import { TouchableOpacity, View, Text } from '../../common';
import { SVGS } from '../../assets';
import { Avatar, Divider } from '../../components';
import { DividerColorVariant, SelectionModeType } from '../../constants';
import { ReactComponent as ArrowLeft } from '@zonofi/svg-icons/arrow_left.svg';

interface CustomerCardProps {
  customer: any;
  onCustomerSelect?: (customer: any) => void;
  onCheckboxToggle?: (customer: any) => void;
  isFirst?: boolean;
  isLast?: boolean;
  selectionMode?: SelectionModeType;
  selectedItem?: boolean;
  titleKey?: string;
  fallbackKeys?: string[];
  showCountryCode?: boolean;
}

export const CustomerCard: React.FC<CustomerCardProps> = ({
  customer,
  onCustomerSelect,
  onCheckboxToggle,
  isFirst = false,
  isLast = false,
  selectionMode = 'multiple',
  selectedItem = false,
  titleKey = '',
  fallbackKeys = [''],
  showCountryCode = false,
}) => {
  const getDisplayTitle = (data: any): string => {
    if (data[titleKey]) return data[titleKey];
    for (const key of fallbackKeys) {
      if (data[key]) return data[key];
    }

    return 'N/A';
  };

  const excludedCustomerIds = useAppSelector(getSelectedItemIds);
  const isSelected =
    selectionMode === 'multiple'
      ? excludedCustomerIds?.includes(customer.inviteId)
      : selectedItem;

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
          {selectionMode === 'multiple' && (
            <img
              src={isSelected ? SVGS.CircleSelected : SVGS.CircleUnselected}
              width={28}
              height={28}
              alt="checkbox"
            />
          )}

          {selectionMode === 'single' && (
            <img
              src={isSelected ? SVGS.SelectedRadio : SVGS.CircleUnselected}
              width={28}
              height={28}
              alt="radiobutton"
            />
          )}

          <Avatar
            profileUrl=""
            id={customer?.inviteId}
            title={getDisplayTitle(customer)}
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
                {getDisplayTitle(customer)}
              </Text>
              {/* <img src={SVGS.ExcludeIcon} style={{ marginLeft: '4px' }} /> */}
            </View>

            <Text className="customer-details-phone font-regular">
              {showCountryCode && customer?.phone && `+91 `}
              {customer?.phone?.startsWith('091')
                ? customer?.phone?.slice(3)
                : customer?.phone}
            </Text>
          </View>
          <ArrowLeft color="#ffffff" width={20} height={20} />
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
