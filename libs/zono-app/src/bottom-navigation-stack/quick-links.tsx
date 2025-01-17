import React from 'react';
import {
  StyleProp,
  StyleSheet,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import { SVGS } from '../assets';
import { Strings, ZONOAPPROUTES } from '../constants';
import { colors, globalStyles } from '../styles';
import { IconTextBox } from './icon-text-box';
import {
  dispatch,
  getIsDistributorFlow,
  updatefromSellerAction,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { Text } from '../common';
import { useNavigation } from '@react-navigation/native';

interface QuickLinksGroupProps {
  containerStyle?: StyleProp<ViewStyle>;
  isDistributorFlow?: boolean;
}
export const QuickLinksGroup: React.FC<QuickLinksGroupProps> = ({
  containerStyle,
  isDistributorFlow = true,
}) => {
  const isCustomerFlow = useAppSelector(getIsDistributorFlow);
  const navigation = useNavigation();

  const quickLinks: {
    name: string;
    iconName: string;
    onPress: () => void;
    alignment: 'col' | 'row';
    textStyle?: StyleProp<TextStyle>;
  }[] = [
    {
      name: Strings.PRODUCTS,
      iconName: 'CatalogIcon',
      onPress: () => {
        dispatch(updatefromSellerAction(false));
        if (isDistributorFlow) {
          //@ts-ignore
          navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
            screen: ZONOAPPROUTES.PRODUCTS_SCREEN,
          });
        } else {
          //@ts-ignore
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
          //@ts-ignore
          navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
            screen: ZONOAPPROUTES.PRODUCTS_SCREEN,
          });
        } else {
          //@ts-ignore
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
          //@ts-ignore
          navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
            screen: ZONOAPPROUTES.ORDERS_SCREEN,
          });
        } else {
          //@ts-ignore
          navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK, {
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
          //@ts-ignore
          navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
            screen: ZONOAPPROUTES.LEDGER_SCREEN,
          });
        } else {
          //@ts-ignore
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
        //@ts-ignore
        navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK, {
          screen: ZONOAPPROUTES.DAYBOOK_SCREEN,
          params: {
            id: 1,
          },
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
          //@ts-ignore
          navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
            screen: ZONOAPPROUTES.PAYMENT_SCREEN,
          });
        } else {
          //@ts-ignore
          navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK, {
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
            const SVG = SVGS[val?.iconName];
            return (
              <View>
                <IconTextBox
                  Icon={<SVG width={68} height={64} />}
                  text={val.name}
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
