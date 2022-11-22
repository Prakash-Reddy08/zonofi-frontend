import React, { useEffect } from 'react';
import { Button, GradientView, Z_SVGS } from '@zonofi/seller-design-system';
import { OnboardingStackNavProps } from '../../../navigation';
import { StyleSheet, View } from 'react-native';
import { colors, fontConfig, Strings } from '@zonofi/shared';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import { InviteInfo } from '@zonofi/seller-onboarding-stack';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {
  getTeamInvites,
  useAcceptTeamInviteMutation,
  useLazyGetWorkspaceQuery,
} from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';

export const TeamInviteScreen: React.FC<
  OnboardingStackNavProps<'TeamInviteScreen'>
> = ({ navigation, route }) => {
  const data = useAppSelector(getTeamInvites);
  const [fetch, response] = useAcceptTeamInviteMutation();
  const [fetchWorkspace, fetchWorkspaceResponse] = useLazyGetWorkspaceQuery();
  const navigateToFirmCreation = () => {
    //@ts-ignore
    navigation.navigate(SELLER_NATIVE_APP_ROUTES.FIRM_CREATION_SCREEN);
  };
  const navigateToInviteAccept = () => {
    //@ts-ignore
    navigation.navigate(SELLER_NATIVE_APP_ROUTES.INVITE_SUCCESS_SCREEN);
    fetch(data[0]?.id);
    fetchWorkspace();
  };

  return (
    <GradientView>
      <View style={styles.center}>
        <View style={styles.logo}>
          <Z_SVGS.ZonoLogo height={79} width={79} />
        </View>
        <InviteInfo
          companyName={data[0]?.senderWorkspace?.companyName}
          userName={data[0]?.senderWorkspace?.userName}
        />
      </View>
      <Button
        variant={'gradient'}
        text={Strings.ACCEPT_THE_INVITE}
        outerStyle={styles.margin}
        onPress={navigateToInviteAccept}
      />
      <Button
        variant={'plain'}
        text={Strings.CREATE_NEW_FIRM}
        outerStyle={styles.margin}
        style={styles.buttonStyle}
        onPress={navigateToFirmCreation}
      />
    </GradientView>
  );
};

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
  regularText: {
    ...fontConfig.default.regular,
    fontSize: 16,
    color: colors.white.color,
    textAlign: 'center',
  },
  margin: {
    marginHorizontal: wp(5),
  },
  logo: {
    marginVertical: hp(6),
  },
  buttonStyle: {
    paddingVertical: 18,
    borderRadius: 10,
    backgroundColor: colors.black.color,
  },
});
