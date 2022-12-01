import React from 'react';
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
  getPrincipalInvite,
  useAcceptPrincipalInviteMutation,
} from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';

export const PrincipalInviteScreen: React.FC<
  OnboardingStackNavProps<'PrincipalInviteScreen'>
> = ({ navigation, route }) => {
  const invite = useAppSelector(getPrincipalInvite)[0];
  const [fetch, response] = useAcceptPrincipalInviteMutation();
  const navigateToInviteAccept = () => {
    fetch({ inviteId: invite.id, workspaceId: invite.senderWorkspaceId });
    //@ts-ignore
    navigation.navigate(SELLER_NATIVE_APP_ROUTES.GET_STARTED_SCREEN);
  };

  return (
    <GradientView>
      <View style={styles.center}>
        <View style={styles.logo}>
          <Z_SVGS.ZonoLogo height={79} width={79} />
        </View>
        <InviteInfo
          companyName={invite.senderWorkspace.spaceName}
          userName={invite.inviteDetails.companyName}
        />
      </View>
      <Button
        variant={'gradient'}
        text={Strings.ACCEPT_THE_INVITE}
        outerStyle={styles.margin}
        onPress={navigateToInviteAccept}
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
