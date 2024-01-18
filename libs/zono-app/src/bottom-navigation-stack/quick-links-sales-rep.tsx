import React from 'react';
import { StyleProp, StyleSheet, Text, TextStyle, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings, TourGuideConfig, ZONOAPPROUTES } from '../constants';
import { CopilotStep } from 'react-native-copilot';
import { IconTextBox } from './icon-text-box';
import { SVGS } from '../assets';
import _ from 'lodash';
import { AppName } from '../types';
import UltimateConfig from 'react-native-ultimate-config';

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
    alignment: 'col' | 'row';
    textStyle?: StyleProp<TextStyle>;
  }[] = [
    {
      name: Strings.CATALOG,
      iconName: 'ShoppingBag',
      onPress: () => {
        navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
          screen: ZONOAPPROUTES.PRODUCTS_SCREEN,
        });
      },
      alignment: UltimateConfig.APP === AppName.PHARMCONNECT ? 'row' : 'col',
      textStyle:
        UltimateConfig.APP === AppName.PHARMCONNECT
          ? undefined
          : [globalStyles.poppinMedium10, { marginTop: -10 }],
    },
    {
      name: Strings.ORDERS,
      iconName: 'Orders',

      onPress: () => {
        navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
          screen: ZONOAPPROUTES.ORDERS_SCREEN,
        });
      },
      alignment: UltimateConfig.APP === AppName.PHARMCONNECT ? 'row' : 'col',
      textStyle:
        UltimateConfig.APP === AppName.PHARMCONNECT
          ? undefined
          : [globalStyles.poppinMedium10, { marginTop: -10 }],
    },
    {
      name: Strings.LEDGER,
      iconName: 'LedgerBook',

      onPress: () => {
        navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
          screen: ZONOAPPROUTES.LEDGER_SCREEN,
        });
      },
      alignment: UltimateConfig.APP === AppName.PHARMCONNECT ? 'row' : 'col',
      textStyle:
        UltimateConfig.APP === AppName.PHARMCONNECT
          ? undefined
          : [globalStyles.poppinMedium10, { marginTop: -10 }],
    },
  ];

  const quickLinksNextRow: {
    name: string;
    iconName: string;
    onPress: () => void;
    alignment: 'col' | 'row';
    textStyle?: StyleProp<TextStyle>;
  }[] = [
    {
      name: Strings.RETURNS,
      iconName: 'Returns',

      onPress: () => {
        navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
          screen: ZONOAPPROUTES.RETURNS_SCREEN,
        });
      },
      alignment: UltimateConfig.APP === AppName.PHARMCONNECT ? 'row' : 'col',
      textStyle:
        UltimateConfig.APP === AppName.PHARMCONNECT
          ? undefined
          : [globalStyles.poppinMedium10, { marginTop: -10 }],
    },
    {
      name: Strings.INVOICES,
      iconName: 'Invoices',

      onPress: () => {
        navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
          screen: ZONOAPPROUTES.INVOICE_SCREEN,
        });
      },
      alignment: UltimateConfig.APP === AppName.PHARMCONNECT ? 'row' : 'col',
      textStyle:
        UltimateConfig.APP === AppName.PHARMCONNECT
          ? undefined
          : [globalStyles.poppinMedium10, { marginTop: -10 }],
    },
    {
      name: Strings.ACCOUNT,
      iconName: 'MyAccount',

      onPress: () => {
        navigation.navigate(ZONOAPPROUTES.ACCOUNT_STACK, {
          screen: ZONOAPPROUTES.ACCOUNT_SCREEN,
        });
      },
      alignment: UltimateConfig.APP === AppName.PHARMCONNECT ? 'row' : 'col',
      textStyle:
        UltimateConfig.APP === AppName.PHARMCONNECT
          ? undefined
          : [globalStyles.poppinMedium10, { marginTop: -10 }],
    },
  ];
  return (
    <View style={[globalStyles.mT12]}>
      <Text
        style={[
          globalStyles.poppinSemiBold14,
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
              alignment={val.alignment}
              textStyle={val.textStyle}
            />
          );
        })}
      </View>
      <View
        style={[
          globalStyles.flex1,
          globalStyles.flexRowAlCenterJcSpaceEve,
          globalStyles.mL4,
          globalStyles.mR8,
          globalStyles.gap8,
          globalStyles.mV10,
        ]}
      >
        {quickLinksNextRow.map((val) => {
          const SVG = SVGS[val.iconName];
          return (
            <IconTextBox
              Icon={<SVG />}
              text={val.name}
              onPress={val.onPress}
              alignment={val.alignment}
              textStyle={val.textStyle}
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
