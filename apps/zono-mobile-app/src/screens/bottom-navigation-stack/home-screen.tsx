import React, { useEffect } from 'react';
import { BottomNavigationStackNavProps } from '../../navigation';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  FeedsModal,
  IconTextBox,
  LedgerInfoScroll,
  OrdersAndDashboardInfo,
  SVGS,
  Strings,
  ZONOAPPROUTES,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import {
  EntityType,
  getSelectedPrincipalAccount,
  useAppSelector,
  useLazyListCartQuery,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

export const HomeScreen: React.FC<
  BottomNavigationStackNavProps<'PrincipalSideBarStack'>
> = ({ navigation, route }) => {
  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);
  const handlePresentModalPress = React.useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);

  React.useLayoutEffect(() => {
    //@ts-ignore
    navigation.setParams({
      onPressFeeds: () => {
        handlePresentModalPress();
      },
    });
  }, [navigation]);

  const navigateToOrders = () => {
    navigation.navigate(ZONOAPPROUTES.ORDERS_SCREEN);
  };
  const navigateToReturns = () => {
    navigation.navigate(ZONOAPPROUTES.RETURNS_SCREEN);
  };

  const [fetch] = useLazyListCartQuery();
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  const getCartList = () => {
    if (
      !_.isNull(selectedPrincipal?.inviteId) &&
      !_.isEmpty(selectedPrincipal?.inviteId)
    ) {
      fetch({
        workspaceId: selectedPrincipal?.principalWorkspaceId,
        body: {
          customerId: selectedPrincipal?.inviteId,
          includeActiveOrders: true,
          includeSummary: true,
        },
      });
    }
  };

  useEffect(() => {
    getCartList();
  }, [selectedPrincipal]);

  return (
    <LinearGradient
      colors={[
        colors['lightTheme'].primary,
        colors['lightTheme'].primaryOpacity80,
        colors['lightTheme'].secondary,
      ]}
      locations={[0, 0.4, 1]}
      style={{
        marginBottom: route?.params?.bottomInsets
          ? route.params.bottomInsets
          : 0,
      }}
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={[globalStyles.mT12]}>
          <Text
            style={[
              globalStyles.poppinSemiBold14,
              { color: colors['lightTheme'].textTertiary },
              styles.scrollHeader,
            ]}
          >
            {Strings.LEDGER}
          </Text>
          <LedgerInfoScroll />
        </View>
        <View style={[globalStyles.mT12]}>
          <Text
            style={[
              globalStyles.poppinSemiBold14,
              { color: colors['lightTheme'].textTertiary },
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
            ]}
          >
            <IconTextBox
              Icon={<SVGS.ShoppingBag />}
              text={Strings.PRODUCTS}
              onPress={() => {
                //@ts-ignore
                navigation.navigate(ZONOAPPROUTES.CART_STACK, {
                  screen: ZONOAPPROUTES.PRODUCTS_SCREEN,
                });
              }}
            />
            <IconTextBox
              Icon={<SVGS.ZonoMoneyIcon />}
              text={Strings.ZONO_MONEY}
            />
            <IconTextBox
              Icon={<SVGS.LedgerBook />}
              text={Strings.LEDGER}
              onPress={() => {
                navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
                  // @ts-ignore
                  screen: ZONOAPPROUTES.LEDGER_SCREEN,
                });
              }}
            />
            <IconTextBox Icon={<SVGS.Chat />} text={Strings.CHANNELS} />
          </View>
        </View>
        <OrdersAndDashboardInfo
          navigateToOrders={navigateToOrders}
          navigateToReturns={navigateToReturns}
          navigateToInvoices={() => {}}
        />
        <FeedsModal
          ref={bottomSheetModalRef}
          entityTypes={[EntityType.Order, EntityType.Claim]}
        />
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  scrollHeader: {
    lineHeight: 24,
    marginLeft: 10,
    marginBottom: 8,
  },
});
