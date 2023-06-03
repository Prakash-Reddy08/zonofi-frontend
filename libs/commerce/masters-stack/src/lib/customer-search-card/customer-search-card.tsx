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
}

export const CustomerSearchCard: React.FC<CustomerSearchCardProps> = ({
  companyName,
  customerCode,
  mobile,
  status,
  cityName,
  enableDivider,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const getTag = (text: any, Icon?: JSX.Element, type?: boolean) => {
    return (
      <View
        style={{
          borderColor: type ? 'transparent' : '#DFE0E0',
          borderWidth: 1,
          padding: 4,
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: 4,
          maxWidth: '30%',
          marginRight: 15,
          backgroundColor: type ? '#EFFBDA' : '#C935321A',
          flexDirection: 'row',
        }}
      >
        {Icon}
        <Text
          style={{
            fontSize: 10,
            color: type ? '#7AA049' : '#C93532',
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
        <View style={{ height: 40 }}>
          <Text
            style={{
              fontSize: 16,
              paddingBottom: 8,
              color: theme.text.primary,
              fontWeight: '600'
            }}
          >
            {companyName}
          </Text>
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
