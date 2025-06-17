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
    <View className="customer-list-container">
      {customers.map((item, index) => {
        const isSelected = selectedIds.some((id) => id === item.id);

        return (
          <View key={index}>
            <View
              className="customer-card"
              style={{
                borderTopLeftRadius: index === 0 ? '12px' : 0,
                borderTopRightRadius: index === 0 ? '12px' : 0,
                borderBottomLeftRadius:
                  index === customers.length - 1 ? '12px' : 0,
                borderBottomRightRadius:
                  index === customers.length - 1 ? '12px' : 0,
              }}
            >
              <View
                className="card-left"
                flexDirection="row"
                style={{
                  marginBottom: index === customers.length - 1 ? '12px' : 0,
                }}
              >
                <TouchableOpacity
                  className="card-left"
                  onPress={() => onCheckboxToggle?.(item)}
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
                    title={item.name}
                    size={avatarSize}
                    style={{ marginLeft: '12px', marginRight: '12px' }}
                  />
                </TouchableOpacity>

                <TouchableOpacity
                  className="card-row"
                  onPress={() => onCustomerSelect?.(item)}
                >
                  <View>
                    <View flexDirection="row">
                      <Text className="customer-name font-medium">
                        {item.name}
                      </Text>
                      {/* <img src={SVGS.ExcludeIcon} style={{ marginLeft: '4px' }} /> */}
                    </View>

                    <Text className="customer-phone font-regular">
                      {item.mobile}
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
              {showDivider && index !== customers.length - 1 && (
                <Divider style={dividerStyle} dividerColor="#F0F0F0" />
              )}
            </View>
          </View>
        );
      })}
    </View>
  );
};
