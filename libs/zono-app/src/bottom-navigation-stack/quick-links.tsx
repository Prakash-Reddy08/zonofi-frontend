import React from 'react';
import {
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewProps,
  ViewStyle,
} from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings, TourGuideConfig, ZONOAPPROUTES } from '../constants';
import { CopilotStep } from 'react-native-copilot';
import { IconTextBox } from './icon-text-box';
import { SVGS } from '../assets';
import _ from 'lodash';
import { AppName } from '../types';
import UltimateConfig from 'react-native-ultimate-config';

interface QuickLinksGroupProps {
  navigation: any;
  containerStyle?: StyleProp<ViewStyle>;
}
export const QuickLinksGroup: React.FC<QuickLinksGroupProps> = ({
  navigation,
  containerStyle,
}) => {
  const quickLinks: {
    name: string;
    iconName: string;
    onPress: () => void;
    alignment: 'col' | 'row';
    textStyle?: StyleProp<TextStyle>;
  }[] = [
    {
      name: Strings.CATALOG,
      iconName: 'CatalogIcon',
      onPress: () => {
        navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
          screen: ZONOAPPROUTES.PRODUCTS_SCREEN,
        });
      },
      alignment: UltimateConfig.APP === AppName.PHARMCONNECT ? 'row' : 'col',
      textStyle:
        UltimateConfig.APP === AppName.PHARMCONNECT
          ? undefined
          : [globalStyles.ttHovesMedium14, { marginTop: -10 }],
    },
    {
      name: Strings.ORDERS,
      iconName: 'LatestOrder',
      onPress: () => {
        navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
          screen: ZONOAPPROUTES.ORDERS_SCREEN,
        });
      },
      alignment: UltimateConfig.APP === AppName.PHARMCONNECT ? 'row' : 'col',
      textStyle:
        UltimateConfig.APP === AppName.PHARMCONNECT
          ? undefined
          : [globalStyles.ttHovesMedium14, { marginTop: -10 }],
    },
    {
      name: Strings.LEDGER,
      iconName: 'LedgerIcon',
      onPress: () => {
        navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
          screen: ZONOAPPROUTES.LEDGER_SCREEN,
        });
      },
      alignment: UltimateConfig.APP === AppName.PHARMCONNECT ? 'row' : 'col',
      textStyle:
        UltimateConfig.APP === AppName.PHARMCONNECT
          ? undefined
          : [globalStyles.ttHovesMedium14, { marginTop: -10 }],
    },
    {
      name: Strings.INVOICES,
      iconName: 'InvoiceIcon',
      onPress: () => {
        navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
          screen: ZONOAPPROUTES.INVOICE_SCREEN,
        });
      },
      alignment: UltimateConfig.APP === AppName.PHARMCONNECT ? 'row' : 'col',
      textStyle:
        UltimateConfig.APP === AppName.PHARMCONNECT
          ? undefined
          : [globalStyles.ttHovesMedium14, { marginTop: -10 }],
    },
  ];
  return (
    <View style={[globalStyles.mT12, containerStyle]}>
      <Text
        style={[
          globalStyles.poppinSemiBold10,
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
          globalStyles.mT16,
        ]}
      >
        {quickLinks.map((val) => {
          const isCatalaog = val.name === Strings.CATALOG;
          const isComingSoon =
            (UltimateConfig.APP === AppName.ZONO_DIGITAL &&
              val.name === Strings.PAYMENTS) ||
            val.name === Strings.CHANNELS;
          const SVG = SVGS[val.iconName];
          return isCatalaog ? (
            <CopilotStep
              text={TourGuideConfig.four.text}
              order={TourGuideConfig.four.order}
              name={TourGuideConfig.four.name}
            >
              <IconTextBox
                Icon={<SVG />}
                text={val.name}
                onPress={val.onPress}
                alignment={val.alignment}
                textStyle={val.textStyle}
              />
            </CopilotStep>
          ) : (
            <IconTextBox
              Icon={<SVG width={74} height={64} />}
              text={val.name}
              comingSoon={isComingSoon}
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
    marginLeft: 10,
    position: 'absolute',
    top: 7,
    left: 3,
  },
});
