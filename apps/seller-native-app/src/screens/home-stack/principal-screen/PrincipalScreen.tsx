import { HomeSideBarStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  LatestSummaryClaimsCard,
  LatestSummaryOrderCard,
  LedgerSummaryCard,
} from '@zonofi/seller-home-stack';
import {
  heightPercentageToDPBoundsViewPort as hvp,
  IconCard,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import { colors, fontConfig, GradientView } from '@zonofi/seller-design-system';
import { SELLER_NATIVE_APP_ROUTES, Strings } from '@zonofi/zono-money-helpers';
import { useAppSelector } from '@zonofi/seller-utilities';
import { getSelectedPrincipal, getWorkspaceId } from '@zonofi/seller-rtk-store';

export const PrincipalScreen: React.FC<
  HomeSideBarStackNavProps<'PrincipalScreen'>
> = ({ navigation }) => {
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  const workspaceId = useAppSelector(getWorkspaceId);
  const navigateToOrderScreen = (orderId?: string) => {
    //@ts-ignore
    navigation.navigate(SELLER_NATIVE_APP_ROUTES.HOMESTACK, {
      screen: SELLER_NATIVE_APP_ROUTES.ORDERS_SCREEN,
      params: {
        orderId: orderId,
      },
    });
  };

  const navigateToClaimScreen = (claimId?: string) => {
    //@ts-ignore
    navigation.navigate(SELLER_NATIVE_APP_ROUTES.HOMESTACK, {
      screen: SELLER_NATIVE_APP_ROUTES.CLAIMS_SCREEN,
      params: {
        claimId: claimId,
      },
    });
  };

  return (
    <ScrollView style={styles.container}>
      <GradientView>
        <LedgerSummaryCard
          workspaceId={workspaceId}
          principalId={selectedPrincipal?.id}
        />
        <View style={styles.iconRow}>
          <IconCard
            iconColor={colors.white.color}
            iconName="document-text"
            iconType="ionicon"
            text={Strings.LEDGER}
            containerStyle={styles.iconContainer}
          />
          <IconCard
            iconColor={colors.white.color}
            iconName="shopping-cart"
            iconType="font-awesome5"
            text={Strings.ORDERS}
            containerStyle={styles.iconContainer}
            onPress={() => navigateToOrderScreen()}
          />
          <IconCard
            iconColor={colors.white.color}
            iconName="bar-graph"
            iconType="entypo"
            text={Strings.CLAIMS}
            containerStyle={styles.iconContainer}
            onPress={() => navigateToClaimScreen()}
          />
          <IconCard
            iconColor={colors.darkGunmetal.primary}
            iconName="rupee"
            iconType="font-awesome"
            iconSize={20}
            text={Strings.CHEQUES}
            containerStyle={styles.iconContainer}
            iconStyle={styles.iconStyle}
          />
        </View>
        <Text style={[styles.medium12, styles.paddingT20, styles.paddingB10]}>
          {Strings.LATEST_ORDERS}
        </Text>
        <LatestSummaryOrderCard
          principalWorkspaceId={selectedPrincipal?.principalWorkspaceId}
          principalInviteId={selectedPrincipal?.inviteId}
          navigate={navigateToOrderScreen}
        />
        <Text style={[styles.medium12, styles.paddingT20, styles.paddingB10]}>
          {Strings.LATEST_CLAIM}
        </Text>
        <LatestSummaryClaimsCard
          principalWorkspaceId={selectedPrincipal?.principalWorkspaceId}
          principalInviteId={selectedPrincipal?.inviteId}
          navigate={navigateToClaimScreen}
        />
      </GradientView>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  iconRow: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
  },
  iconContainer: {
    height: hvp(70),
    width: wvp(70),
  },
  iconStyle: {
    height: 30,
    width: 30,
    borderRadius: 15,
    textAlign: 'center',
    textAlignVertical: 'center',
    backgroundColor: 'white',
  },
  medium12: {
    ...fontConfig.default.medium,
    fontSize: 12,
    color: colors.white.color,
  },
  paddingT20: {
    paddingTop: hvp(20),
  },
  paddingB10: {
    paddingBottom: hvp(7),
  },
});
