import { HomeStackNavProps } from '../../../navigation/stack-param-list';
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
  LinkedWorkspaceBottomModalSheet,
} from '@zonofi/seller-home-stack';
import {
  Avatar,
  heightPercentageToDPBoundsViewPort as hvp,
  IconCard,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import {
  colors,
  fontConfig,
  GradientView,
  Z_SVGS,
} from '@zonofi/seller-design-system';
import { SELLER_NATIVE_APP_ROUTES, Strings } from '@zonofi/zono-money-helpers';
import { useAppSelector } from '@zonofi/seller-utilities';
import {
  getLinkedWorkspaces,
  getSelectedPrincipal,
  getSelectedPrincipalAccount,
  getWorkspaceId,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

export const PrincipalScreen: React.FC<
  HomeStackNavProps<'PrincipalScreen'>
> = ({ navigation }) => {
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);
  const presentModal = React.useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);
  const closeModal = React.useCallback(() => {
    bottomSheetModalRef.current?.close();
  }, []);

  const workspaceId = useAppSelector(getWorkspaceId);
  const linkedWorkspaces = useAppSelector(getLinkedWorkspaces);

  const navigateToOrderScreen = (orderId?: string) => {
    //@ts-ignore
    navigation.navigate(SELLER_NATIVE_APP_ROUTES.MICROAPP_STACK, {
      screen: SELLER_NATIVE_APP_ROUTES.ORDERS_SCREEN,
      params: {
        orderId: orderId,
      },
    });
  };

  const navigateToLedgerScreen = (id: string, name: string) => {
    //@ts-ignore
    navigation.navigate(SELLER_NATIVE_APP_ROUTES.PRINCIPAL_STACK, {
      screen: SELLER_NATIVE_APP_ROUTES.LEDGER_SCREEN,
      params: {
        partyWorkspaceId: id,
        partyName: name,
      },
    });
  };

  const navigateToClaimScreen = (claimId?: string) => {
    //@ts-ignore
    navigation.navigate(SELLER_NATIVE_APP_ROUTES.MICROAPP_STACK, {
      screen: SELLER_NATIVE_APP_ROUTES.CLAIMS_SCREEN,
      params: {
        claimId: claimId,
      },
    });
  };

  const navigateToChequeBookScreen = (claimId?: string) => {
    //@ts-ignore
    navigation.navigate(SELLER_NATIVE_APP_ROUTES.PRINCIPAL_STACK, {
      screen: SELLER_NATIVE_APP_ROUTES.CHEQUEBOOK_SCREEN,
      params: {
        claimId: claimId,
      },
    });
  };

  return (
    <ScrollView style={styles.container}>
      <GradientView>
        {selectedPrincipal && (
          <View style={styles.workspaceContainer}>
            <View style={styles.flexRowCenter}>
              <Avatar
                title={
                  selectedPrincipal.spaceName ? selectedPrincipal.spaceName : ''
                }
                profileUrl={selectedPrincipal.profilePic}
              />

              <Text style={styles.spaceName}>
                {_.startCase(_.camelCase(selectedPrincipal?.spaceName))}
              </Text>
            </View>

            {linkedWorkspaces && linkedWorkspaces?.length > 1 && (
              <TouchableOpacity onPress={presentModal}>
                <Text style={styles.change}>
                  {Strings.CHANGE.toUpperCase()}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        )}
        <LedgerSummaryCard
          workspaceId={workspaceId}
          principalId={selectedPrincipal?.id}
        />
        <View style={styles.iconRow}>
          <IconCard
            img={<Z_SVGS.Paper />}
            text={Strings.LEDGER}
            containerStyle={styles.iconContainer}
            onPress={() =>
              navigateToLedgerScreen(
                selectedPrincipal?.id ?? '',
                selectedPrincipal?.spaceName ?? ''
              )
            }
          />
          <IconCard
            img={<Z_SVGS.Delivery />}
            text={Strings.ORDERS}
            containerStyle={styles.iconContainer}
            onPress={() => navigateToOrderScreen()}
          />
          <IconCard
            img={<Z_SVGS.BarChart />}
            text={Strings.CLAIMS}
            containerStyle={styles.iconContainer}
            onPress={() => navigateToClaimScreen()}
          />
          <IconCard
            img={<Z_SVGS.Money />}
            text={Strings.CHEQUES}
            containerStyle={styles.iconContainer}
            onPress={navigateToChequeBookScreen}
          />
        </View>

        <LinkedWorkspaceBottomModalSheet
          ref={bottomSheetModalRef}
          closeModal={closeModal}
        />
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
          loading={false}
        />
      </GradientView>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  workspaceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  flexRowCenter: { flexDirection: 'row', alignItems: 'center' },
  spaceName: {
    ...fontConfig.default.semiBold,
    color: colors.white.color,
    fontSize: 18,
    paddingLeft: 10,
  },
  change: {
    ...fontConfig.default.semiBold,
    color: colors.pearlAqua.color,
    fontSize: 14,
  },
  container: {
    flex: 1,
    backgroundColor: colors.richBlack.color,
    paddingBottom: 5,
  },
  iconRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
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
