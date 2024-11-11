import React from 'react';
import { StyleSheet, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings, ZONOAPPROUTES } from '../constants';
import { IconTextBox } from './icon-text-box';
import { SVGS } from '../assets';
import { SCREEN_WIDTH } from '@gorhom/bottom-sheet';
import { dispatch, updatefromSellerAction } from '@zonofi/seller-rtk-store';
import { Text } from '../common';

interface QuickLinksGroupSalesRepProps {
  navigation: any;
}
export const QuickLinksGroupSalesRep: React.FC<
  QuickLinksGroupSalesRepProps
> = ({ navigation }) => {
  const quickLinks: {
    name: string;
    iconName: string;
    onPress: () => void;
  }[] = [
    {
      name: Strings.CATALOG,
      iconName: 'ShoppingBag',
      onPress: () => {
        dispatch(updatefromSellerAction(false));
        navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
          screen: ZONOAPPROUTES.PRODUCTS_SCREEN,
        });
      },
    },
    {
      name: Strings.ORDERS,
      iconName: 'Orders',
      onPress: () => {
        navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
          screen: ZONOAPPROUTES.ORDERS_SCREEN,
        });
      },
    },
    {
      name: Strings.LEDGER,
      iconName: 'LedgerBook',
      onPress: () => {
        navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
          screen: ZONOAPPROUTES.LEDGER_SCREEN,
        });
      },
    },
  ];

  const quickLinksNextRow: {
    name: string;
    iconName: string;
    onPress: () => void;
  }[] = [
    {
      name: Strings.INVOICES,
      iconName: 'Invoices',
      onPress: () => {
        navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
          screen: ZONOAPPROUTES.INVOICE_SCREEN,
        });
      },
    },
  ];
  return (
    <View style={[globalStyles.mT12]}>
      <Text
        style={[
          globalStyles.ttHovesDemiBold14,
          { color: colors['lightTheme'].homeScreenHeaderText },
          styles.scrollHeader,
        ]}
      >
        {Strings.QUICK_LINKS}
      </Text>
      <View
        style={[
          globalStyles.flex1,
          globalStyles.flexRowAlCenterJcSpaceEve,
          globalStyles.mL4,
          globalStyles.mR8,
          globalStyles.gap8,
        ]}
      >
        {quickLinks.map((val) => {
          const SVG = SVGS[val.iconName];
          return (
            <IconTextBox
              Icon={<SVG />}
              text={val.name}
              onPress={val.onPress}
              alignment={'col'}
              textStyle={[globalStyles.ttHovesMedium10, { marginTop: -10 }]}
            />
          );
        })}
      </View>
      <View
        style={[
          globalStyles.flex1,
          globalStyles.flexRowAlCenterJcFlexStart,
          globalStyles.mL4,
          globalStyles.mR8,
          globalStyles.mV10,
          { width: SCREEN_WIDTH * 0.31 },
        ]}
      >
        {quickLinksNextRow.map((val) => {
          const SVG = SVGS[val.iconName];
          return (
            <IconTextBox
              Icon={<SVG />}
              text={val.name}
              onPress={val.onPress}
              alignment={'col'}
              textStyle={[globalStyles.ttHovesMedium10, { marginTop: -10 }]}
            />
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  scrollHeader: {
    lineHeight: 24,
    marginLeft: 10,
    marginBottom: 8,
  },
});
