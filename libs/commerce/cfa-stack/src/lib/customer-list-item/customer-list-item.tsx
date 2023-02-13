import { SVGS } from '@zonofi/commerce-design-system';
import { colors, fontConfig } from '@zonofi/shared';
import React from 'react';
import { Text, View } from 'react-native';
import { Divider } from 'react-native-paper';

/* eslint-disable-next-line */
export interface CustomerListItemProps {}

export const CustomerListItem: React.FC<CustomerListItemProps> = () => {
  const display = (heading: string, value: string) => {
    return (
      <View style={{}}>
        <Text
          style={{
            ...fontConfig.default.medium,
            fontSize: 11,
            color: colors.metallicSilver.color,
            letterSpacing: 1.1,
          }}
        >
          {heading.toLocaleUpperCase()}
        </Text>
        <Text
          style={{
            ...fontConfig.default.regular,
            fontSize: 16,
            color: colors.manatee.color,
          }}
        >
          {value}
        </Text>
      </View>
    );
  };

  return (
    <View
      style={{
        backgroundColor: colors.gunMetal.opacity50,
        marginVertical: '1%',
        borderRadius: 6,
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          paddingVertical: '1%',
          paddingHorizontal: '3%',
          justifyContent: 'space-between',
        }}
      >
        <View>
          <Text
            style={{
              ...fontConfig.default.regular,
              fontSize: 14,
              color: colors.manatee.color,
            }}
          >
            Prabhakar
          </Text>
          <Text
            style={{
              ...fontConfig.default.medium,
              fontSize: 11,
              color: colors.metallicSilver.color,
              letterSpacing: 1.1,
            }}
          >
            834AE36442
          </Text>
        </View>
        <img src={SVGS.RightArrowCircleIcon} />
      </View>
      <Divider
        style={{
          backgroundColor: colors.manatee.opacity20,
          height: 1,
          marginVertical: '1%',
        }}
      />
      <View
        style={{
          flexDirection: 'row',
          paddingVertical: '1%',
          paddingHorizontal: '3%',
          justifyContent: 'space-between',
        }}
      >
        {display('ROUTE GROUP', '834AE36442')}
        {display('OTHER GROUPS', '30049039')}
        {display('MOBILE NUMBER', '7732032957')}
      </View>
    </View>
  );
};

export default CustomerListItem;
