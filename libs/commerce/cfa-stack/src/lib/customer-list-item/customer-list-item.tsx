import { SVGS } from '@zonofi/commerce-design-system';
import { colors, fontConfig } from '@zonofi/shared';
import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { Divider } from 'react-native-paper';

/* eslint-disable-next-line */
export interface CustomerListItemProps {
  name: string;
  id: string;
}

export const CustomerListItem: React.FC<CustomerListItemProps> = ({
  name,
  id,
}) => {
  const display = (heading: string, value: string) => {
    return (
      <View style={{}}>
        <Text style={styles.boldText}>{heading.toLocaleUpperCase()}</Text>
        <Text style={styles.regularText}>{value}</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.section}>
        <View>
          <Text style={styles.regularText}>{name}</Text>
          <Text style={styles.boldText}>{id} </Text>
        </View>
        <img src={SVGS.RightArrowCircleIcon} />
      </View>
      {/* <Divider style={styles.divider} />
      <View style={styles.section}>
        {display('ROUTE GROUP', '834AE36442')}
        {display('OTHER GROUPS', '30049039')}
        {display('MOBILE NUMBER', '7732032957')}
      </View> */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.gunMetal.opacity50,
    marginVertical: '1%',
    borderRadius: 6,
  },
  section: {
    flexDirection: 'row',
    paddingVertical: '1%',
    paddingHorizontal: '3%',
    justifyContent: 'space-between',
  },
  regularText: {
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.manatee.color,
  },
  boldText: {
    ...fontConfig.default.medium,
    fontSize: 11,
    color: colors.metallicSilver.color,
    letterSpacing: 1.1,
  },
  divider: {
    backgroundColor: colors.manatee.opacity20,
    height: 1,
    marginVertical: '1%',
  },
});

export default CustomerListItem;
