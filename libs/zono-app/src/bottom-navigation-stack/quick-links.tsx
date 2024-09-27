import React from 'react';
import {
  StyleProp,
  StyleSheet,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import { CopilotStep } from 'react-native-copilot';
import { SVGS } from '../assets';
import { Strings, TourGuideConfig, ZONOAPPROUTES } from '../constants';
import { colors, globalStyles } from '../styles';
import { IconTextBox } from './icon-text-box';
import {
  dispatch,
  getIsDistributorFlow,
  updatefromSellerAction,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { Text } from '../common';

interface QuickLinksGroupProps {
  navigation: any;
  containerStyle?: StyleProp<ViewStyle>;
  isDistributorFlow?: boolean;
}
export const QuickLinksGroup: React.FC<QuickLinksGroupProps> = ({
  navigation,
  containerStyle,
  isDistributorFlow = true,
}) => {
  const isCustomerFlow = useAppSelector(getIsDistributorFlow);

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
        dispatch(updatefromSellerAction(false));
        if (isDistributorFlow) {
          navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
            screen: ZONOAPPROUTES.PRODUCTS_SCREEN,
          });
        } else {
          navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
            screen: ZONOAPPROUTES.PRODUCTS_SCREEN,
            params: {
              isHideAddToCartOrOrder: true,
            },
          });
        }
      },
      alignment: 'col',
      textStyle: [globalStyles.ttHovesMedium14, { marginTop: -6 }],
    },
    {
      name: Strings.SCHEMES,
      iconName: 'SchemesIcon',
      onPress: () => {
        dispatch(updatefromSellerAction(false));
        if (isDistributorFlow) {
          navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
            screen: ZONOAPPROUTES.PRODUCTS_SCREEN,
          });
        } else {
          navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
            screen: ZONOAPPROUTES.PRODUCTS_SCREEN,
            params: {
              isHideAddToCartOrOrder: true,
              id: 1,
            },
          });
        }
      },
      alignment: 'col',
      textStyle: [globalStyles.ttHovesMedium14, { marginTop: -6 }],
    },
    {
      name: Strings.ORDERS,
      iconName: 'OrdersIcon',
      onPress: () => {
        if (isDistributorFlow) {
          navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
            screen: ZONOAPPROUTES.ORDERS_SCREEN,
          });
        } else {
          navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK_SALES_REP, {
            screen: ZONOAPPROUTES.DAYBOOK_SCREEN,
            params: {
              id: 0,
            },
          });
        }
      },
      alignment: 'col',
      textStyle: [globalStyles.ttHovesMedium14, { marginTop: -6 }],
    },
    {
      name: Strings.LEDGER,
      iconName: 'LedgerIcon',
      onPress: () => {
        if (isDistributorFlow) {
          navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
            screen: ZONOAPPROUTES.LEDGER_SCREEN,
          });
        } else {
          navigation.navigate(ZONOAPPROUTES.CUSTOMER_STACK, {
            screen: ZONOAPPROUTES.CUSTOMERS_SELECTION_SCREEN,
            params: {
              navigationScreen: 'ledger',
            },
          });
        }
      },
      alignment: 'col',
      textStyle: [globalStyles.ttHovesMedium14, { marginTop: -6 }],
    },
    {
      name: Strings.INVOICES,
      iconName: 'InvoiceIcon',
      onPress: () => {
        navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
          screen: ZONOAPPROUTES.INVOICE_SCREEN,
        });
      },
      alignment: 'col',
      textStyle: [globalStyles.ttHovesMedium14, { marginTop: -6 }],
    },
    {
      name: Strings.PAYMENTS,
      iconName: 'PaymentIcon',
      onPress: () => {
        if (isDistributorFlow) {
          navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
            screen: ZONOAPPROUTES.PAYMENT_SCREEN,
          });
        } else {
          navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK_SALES_REP, {
            screen: ZONOAPPROUTES.DAYBOOK_SCREEN,
            params: {
              id: 2,
            },
          });
        }
      },
      alignment: 'col',
      textStyle: [globalStyles.ttHovesMedium14, { marginTop: -6 }],
    },
  ];
  return (
    <View style={[globalStyles.mT12, containerStyle]}>
      <Text
        style={[
          globalStyles.ttHovesDemiBold10,
          { color: colors['lightTheme'].homeScreenHeaderText },
          styles.scrollHeader,
        ]}
      >
        {Strings.QUICK_LINKS}
      </Text>
      <View
        style={[
          globalStyles.flexRowAlCenterJcFlexStart,
          globalStyles.mL4,
          globalStyles.mR8,
          globalStyles.gap6,
          globalStyles.mT24,
          globalStyles.pH4,
          globalStyles.flexWrap,
          isCustomerFlow && globalStyles.mB16,
        ]}
      >
        {quickLinks
          ?.filter((i) => {
            if (isCustomerFlow) {
              return ![Strings.SCHEMES]?.includes(i.name);
            }
            return i;
          })
          .map((val) => {
            const isCatalaog = val.name === Strings.CATALOG;
            const isComingSoon = val.name === Strings.CHANNELS;
            const SVG = SVGS[val.iconName];
            return isCatalaog ? (
              <CopilotStep
                text={TourGuideConfig.four.text}
                order={TourGuideConfig.four.order}
                name={TourGuideConfig.four.name}
              >
                <View>
                  <IconTextBox
                    Icon={<SVG width={68} height={64} />}
                    text={val.name}
                    onPress={val.onPress}
                    alignment={val.alignment}
                    textStyle={val.textStyle}
                  />
                </View>
              </CopilotStep>
            ) : (
              <View>
                <IconTextBox
                  Icon={<SVG width={68} height={64} />}
                  text={val.name}
                  comingSoon={isComingSoon}
                  onPress={val.onPress}
                  alignment={val.alignment}
                  textStyle={val.textStyle}
                />
              </View>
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
