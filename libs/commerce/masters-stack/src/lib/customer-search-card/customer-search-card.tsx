/* eslint-disable-next-line */
import React from 'react';
import { SearchCard } from '@zonofi/commerce-design-system';
import { ThemeContext } from '@zonofi/shared';
import { useContext } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';
import { UpdateProps } from '@zonofi/seller-rtk-store';
export interface CustomerSearchCardProps {
  companyName?: string;
  customerCode?: string;
  mobile?: number;
  status?: boolean;
  enableDivider?: boolean;
  cityName?: string;
  isActive?: boolean;
  highlightedText?: string;
}

export const CustomerSearchCard: React.FC<CustomerSearchCardProps> = ({
  companyName,
  customerCode,
  mobile,
  status,
  cityName,
  enableDivider,
  isActive,
  highlightedText,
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
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            {companyName?.split('').map((x) => {
              const fontWeight =
                highlightedText?.toLowerCase().includes(x.toLowerCase()) &&
                companyName
                  ?.toLowerCase()
                  .includes(highlightedText?.toLowerCase())
                  ? '600'
                  : '500';
              return (
                <Text
                  style={{
                    fontWeight,
                    fontSize: 16,
                    paddingBottom: 8,
                    color: theme.text.primary,
                    height: 20,
                    marginTop: -4,
                  }}
                >
                  {x}
                </Text>
              );
            })}
          </View>
          {/* <Text
            style={{
              fontSize: 16,
              paddingBottom: 8,
              color: theme.text.primary,
              fontWeight: '600',
              height: 20,
              marginTop: -4
            }}
          >
            
            
          </Text> */}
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
      enableDivider={enableDivider}
    />
  );
};

export default CustomerSearchCard;
