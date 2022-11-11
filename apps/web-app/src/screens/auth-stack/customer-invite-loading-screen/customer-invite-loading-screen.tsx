import { colors, FadeInView, ZonoLogo } from '@zonofi/zono-money-design-system';
import { WEBROUTES } from '@zonofi/zono-money-helpers';
import {
  useLazyGetCustomerInviteDetailsQuery,
  useLazyGetGuestTokenQuery,
  isGuestAuthenticated,
  useAppSelector,
} from '@zonofi/zono-money-store';
import React, { useEffect } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { ActivityIndicator } from 'react-native-paper';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useNavigate, useParams } from 'react-router-dom';

interface CustomerInviteLoadingScreenProps {}

const ANIMATION_DURATION = 2000;

export const CustomerInviteLoadingScreen: React.FC<
  CustomerInviteLoadingScreenProps
> = () => {
  const navigate = useNavigate();
  const params = useParams();
  const { inviteId } = params;
  const [fetchInviteDetails, inviteDetailsResponse] =
    useLazyGetCustomerInviteDetailsQuery();
  const [fetchGuestToken, guestTokenResponse] = useLazyGetGuestTokenQuery();
  const isGuestUserAuthenticated = useAppSelector(isGuestAuthenticated);

  const invitedUserOperations = (inviteId: string | undefined) => {
    if (inviteId) {
      fetchInviteDetails(inviteId);
      fetchGuestToken({ inviteId: inviteId });
    }
  };

  useEffect(() => {
    if (inviteId) {
      invitedUserOperations(inviteId);
    }
  }, [inviteId]);

  useEffect(() => {
    setTimeout(() => {
      if (inviteDetailsResponse?.isSuccess && isGuestUserAuthenticated) {
        navigate(WEBROUTES.VENDOR_SCREEN);
      } else if (inviteDetailsResponse?.isError) {
        navigate(WEBROUTES.ERROR_SCREEN);
      }
    }, ANIMATION_DURATION);
  }, [isGuestUserAuthenticated, inviteDetailsResponse]);

  return (
    <LinearGradient
      colors={[
        colors.blackLinearGradient.firstcolor,
        colors.blackLinearGradient.secondcolor,
      ]}
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        height: hp(100),
      }}
    >
      <FadeInView duration={ANIMATION_DURATION}>
        <ZonoLogo align="column" />
      </FadeInView>
      {inviteDetailsResponse.isLoading && (
        <ActivityIndicator animating={true} color={colors.zonoWhite.color} />
      )}
    </LinearGradient>
  );
};
