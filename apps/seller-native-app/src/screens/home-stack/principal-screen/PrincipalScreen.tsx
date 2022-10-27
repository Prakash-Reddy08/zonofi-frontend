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
  LinkedWorkspaceBottomModalSheet,
} from '@zonofi/seller-home-stack';
import {
  AnimatedIcon,
  Avatar,
  heightPercentageToDPBoundsViewPort as hvp,
  IconCard,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import { colors, fontConfig, GradientView } from '@zonofi/seller-design-system';
import { SELLER_NATIVE_APP_ROUTES, Strings } from '@zonofi/zono-money-helpers';
import { useAppSelector } from '@zonofi/seller-utilities';
import {
  getLinkedWorkspaces,
  getSelectedPrincipal,
  getWorkspaceId,
  selectPrincipal,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import {
  BottomSheetFlatList,
  BottomSheetModal,
  useBottomSheetModal,
} from '@gorhom/bottom-sheet';
import Icon from 'react-native-easy-icon';
import { useDispatch } from 'react-redux';

export const PrincipalScreen: React.FC<
  HomeSideBarStackNavProps<'PrincipalScreen'>
> = ({ navigation }) => {
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);
  const presentModal = React.useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);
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
        <View style={styles.workspaceContainer}>
          <View style={styles.flexRowCenter}>
            <Avatar
              title={
                selectedPrincipal.spaceName ? selectedPrincipal.spaceName : ''
              }
              profileUrl={selectedPrincipal.profilePic}
            />

            <Text style={styles.spaceName}>
              {_.startCase(_.camelCase(selectedPrincipal.spaceName))}
            </Text>
          </View>

          <TouchableOpacity onPress={presentModal}>
            <Text style={styles.change}>{Strings.CHANGE}</Text>
          </TouchableOpacity>
        </View>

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
      <LinkedWorkspaceBottomModalSheet ref={bottomSheetModalRef} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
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
    paddingLeft: 10,
  },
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
