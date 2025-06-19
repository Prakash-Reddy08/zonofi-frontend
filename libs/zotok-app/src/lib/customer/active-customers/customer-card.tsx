import React from 'react';
import './customer-card.scss';
import {
  View,
  SVGS,
  Text,
  Avatar,
  Divider,
  TouchableOpacity,
} from '@zonofi/zotok-app';
import {
  ActiveCustomer,
  getSelectedItemIds,
  useAppSelector,
} from '@zonofi/zono-money-store';

interface CustomerCardProps {
  customer: ActiveCustomer;
  onCustomerSelect?: (customer: ActiveCustomer) => void;
  onCheckboxToggle?: (customer: ActiveCustomer) => void;
  dividerStyle?: React.CSSProperties;
  isFirst?: boolean;
  isLast?: boolean;
}

export const CustomerCard: React.FC<CustomerCardProps> = ({
  customer,
  onCustomerSelect,
  onCheckboxToggle,
  dividerStyle = {
    width: '70vw',
    alignSelf: 'flex-end',
    marginTop: '12px',
  },
  isFirst = false,
  isLast = false,
}) => {
  const excludedCustomerIds = useAppSelector(getSelectedItemIds);
  const isSelected = excludedCustomerIds?.includes(customer.inviteId);

  return (
    <View
      className="active-customer-card"
      style={{
        borderTopLeftRadius: isFirst ? '12px' : 0,
        borderTopRightRadius: isFirst ? '12px' : 0,
        borderBottomLeftRadius: isLast ? '12px' : 0,
        borderBottomRightRadius: isLast ? '12px' : 0,
      }}
    >
      <View
        className="active-customer-card-content"
        flexDirection="row"
        style={{ marginBottom: isLast ? '12px' : 0 }}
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
            <View flexDirection="row">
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

      {!isLast && <Divider style={dividerStyle} dividerColor="#f0f0f0" />}
    </View>
  );
};
