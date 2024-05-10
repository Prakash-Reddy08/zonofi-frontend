/* eslint-disable-next-line */
import React from 'react';
import { SearchCard } from '@zonofi/seller-design-system';
import { ThemeContext, colors } from '@zonofi/shared';
import { useContext } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';

export interface CustomerSearchCardProps {
  companyName?: string;
  customerCode?: string;
  mobile?: string;
  status?: string;
  enableDivider?: boolean;
  cityName?: string;
  isActive?: boolean;
  setSelectedId?: (selectedId: string) => void;
  setIsCustomerDetailsDrawerOpen?: (value: boolean) => void;
  customerId?: string;
  showViewDetail?: boolean;
}

export const CustomerSearchCard: React.FC<CustomerSearchCardProps> = ({
  companyName,
  customerCode,
  mobile,
  status,
  cityName,
  enableDivider,
  isActive,
  setSelectedId,
  setIsCustomerDetailsDrawerOpen,
  customerId,
  showViewDetail,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const text = isActive ? 'UNLOCKED' : 'LOCKED';
  const iconName = isActive ? 'unlock' : 'lock';
  const color = isActive ? '#00C17F' : '#C93532';
  const getTag = (text: any, Icon?: JSX.Element, type?: boolean) => {
    return (
      <View
        style={{
          borderRadius: 2,
          flexDirection: 'row',
          justifyContent: 'space-around',
          alignItems: 'center',
          backgroundColor: type
            ? 'rgba(100, 230, 186, 0.1)'
            : 'rgba(232, 91, 73, 0.1)',
          width: 75,
          height: 18,
        }}
      >
        {Icon}
        <Text
          style={{
            fontSize: 10,
            color: color,
          }}
          numberOfLines={2}
          ellipsizeMode="tail"
        >
          {text}
        </Text>
      </View>
    );
  };
  return (
    <SearchCard
      left={
        <View style={{ height: 51 }}>
          <Text
            style={{
              fontSize: 16,
              paddingBottom: 8,
              color: theme.text.primary,
              fontWeight: '600',
              height: 20,
              marginTop: -4,
            }}
          >
            {companyName}
          </Text>
          <View style={{ flexDirection: 'row', marginVertical: 5 }}>
            {getTag(
              text,
              <Icon
                type={'evilicon'}
                name={iconName}
                size={14}
                color={color}
              />,
              isActive
            )}
          </View>
          <Text
            style={{
              fontSize: 12,
              fontFamily: theme.fontConfig.regular.fontFamily,
              color: theme.text.primary,
            }}
          >{`${customerCode} | Mobile: ${mobile} | City: ${cityName}`}</Text>
        </View>
      }
      right={
        showViewDetail ? (
          <TouchableOpacity
            style={{ flexDirection: 'row', height: 20, alignItems: 'center' }}
            onPress={() => {
              customerId && setSelectedId && setSelectedId(customerId);
              setIsCustomerDetailsDrawerOpen &&
                setIsCustomerDetailsDrawerOpen(true);
            }}
          >
            <Text
              style={{
                color: colors.steelBlue.color,
                fontFamily: theme.fontConfig.semiBold.fontFamily,
                fontSize: 12,
              }}
            >
              View Details
            </Text>
            <Icon
              type={'font-awesome'}
              name={'arrow-circle-right'}
              color={colors.steelBlue.color}
              size={12}
              style={{ marginLeft: 8, marginTop: 3 }}
            />
          </TouchableOpacity>
        ) : undefined
      }
      enableDivider={enableDivider}
    />
  );
};

export default CustomerSearchCard;
