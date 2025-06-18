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
  customers: ActiveCustomer[];
  onCustomerSelect?: (customer: ActiveCustomer) => void;
  onCheckboxToggle?: (customer: ActiveCustomer) => void;
  showCheckbox?: boolean;
  showDivider?: boolean;
  dividerStyle?: React.CSSProperties;
  avatarSize?: number;
  selectedIds?: number[];
}

export const ActiveCustomerList: React.FC<ActiveCustomerListProps> = ({
  customers,
  onCustomerSelect,
  onCheckboxToggle,
  showCheckbox = true,
  showDivider = true,
  dividerStyle = {
    width: '70vw',
    alignSelf: 'flex-end',
    marginTop: '12px',
  },
  avatarSize = 36,
  selectedIds = [],
}) => {
  return (
    <View className="active-customer-list">
      {customers.map((customer, index) => {
        const isSelected = selectedIds.includes(customer.id);
        const isFirst = index === 0;
        const isLast = index === customers.length - 1;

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
                  {showCheckbox && (
                    <img
                      src={
                        isSelected ? SVGS.CircleSelected : SVGS.CircleUnselected
                      }
                      width={28}
                      height={28}
                      alt="checkbox"
                    />
                  )}
                  <Avatar
                    profileUrl=""
                    title={customer.name}
                    size={avatarSize}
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
                  <img
                    src={SVGS.ArrowLeft}
                    width={20}
                    height={20}
                    alt="arrow"
                  />
                </TouchableOpacity>
              </View>

              {showDivider && !isLast && (
                <Divider style={dividerStyle} dividerColor="#F0F0F0" />
              )}
            </View>
          </View>
        );
      })}
    </View>
  );
};
