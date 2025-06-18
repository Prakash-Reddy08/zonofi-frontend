import React from 'react';
import './active-customer-list.scss';
import {
  View,
  SVGS,
  Text,
  Avatar,
  Divider,
  TouchableOpacity,
} from '@zonofi/zotok-app';

interface ActiveCustomer {
  id: number;
  name: string;
  mobile: string;
}

interface ActiveCustomerListProps {
  customer: ActiveCustomer;
  onCustomerSelect?: (customer: ActiveCustomer) => void;
  onCheckboxToggle?: (customer: ActiveCustomer) => void;
  dividerStyle?: React.CSSProperties;
  selectedIds?: number[];
  isFirst?: boolean;
  isLast?: boolean;
}

export const ActiveCustomerList: React.FC<ActiveCustomerListProps> = ({
  customer,
  onCustomerSelect,
  onCheckboxToggle,
  dividerStyle = {
    width: '70vw',
    alignSelf: 'flex-end',
    marginTop: '12px',
  },
  selectedIds = [],
  isFirst = false,
  isLast = false,
}) => {
  const isSelected = selectedIds.includes(customer.id);

  return (
    <View key={customer.id}>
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
              title={customer.name}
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
                  {customer.name}
                </Text>
                {/* <img src={SVGS.ExcludeIcon} style={{ marginLeft: '4px' }} /> */}
              </View>

              <Text className="customer-details-phone font-regular">
                {customer.mobile}
              </Text>
            </View>
            <img src={SVGS.ArrowLeft} width={20} height={20} alt="arrow" />
          </TouchableOpacity>
        </View>

        {!isLast && <Divider style={dividerStyle} dividerColor="#F0F0F0" />}
      </View>
    </View>
  );
};
