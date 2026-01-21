import React from 'react';
import './customer-card.scss';
import { getSelectedItemIds, useAppSelector } from '@zonofi/zono-money-store';
import { TouchableOpacity } from '../../common';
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
  needCheckBoxSelection?: boolean;
  dividerStyle?: string;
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
  needCheckBoxSelection = false,
  dividerStyle,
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
    <div
      className={`active-customer-card
        ${isFirst ? 'first-card' : ''}
        ${isLast ? 'last-card' : ''}`}
    >
      <div
        className={`active-customer-card-content ${
          isLast ? 'last-card-margin' : ''
        }`}
      >
        {selectionMode !== 'null' ? (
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
        ) : (
          <Avatar
            profileUrl=""
            id={customer?.inviteId}
            title={getDisplayTitle(customer)}
            size={36}
            style={{ marginRight: '12px' }}
          />
        )}

        <TouchableOpacity
          className="customer-details"
          onPress={() => onCustomerSelect?.(customer)}
        >
          <div>
            <div className="customer-details-card">
              <span className="customer-details-name font-medium">
                {getDisplayTitle(customer)}
              </span>
              {/* <img src={SVGS.ExcludeIcon} style={{ marginLeft: '4px' }} /> */}
            </div>

            <span className="customer-details-phone font-regular">
              {customer?.phone ? `+${customer?.phone}` : 'N/A'}
            </span>
          </div>
          <ArrowLeft color="#ffffff" width={20} height={20} />
        </TouchableOpacity>
      </div>

      {!isLast && (
        <Divider
          className={`divider-view ${dividerStyle}`}
          colorVariant={DividerColorVariant.PRIMARY}
        />
      )}
    </div>
  );
};
