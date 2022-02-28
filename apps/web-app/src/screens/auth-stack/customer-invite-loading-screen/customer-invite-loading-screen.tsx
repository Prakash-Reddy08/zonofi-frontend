import { LoginForm } from '@zonofi/auth-stack';
import { colors, FadeInView, ZonoLogo } from '@zonofi/design-system';
import { WEBROUTES } from '@zonofi/helpers';
import {
  getIsAuthenticated,
  store,
  updateLastlinkClicked,
} from '@zonofi/store';
import {
  useGetCustomerInviteDeatilsQuery,
  useLazyGetCustomerInviteDeatilsQuery,
} from 'libs/store/src/lib/customer-invite/customer-invite-api';
import React, { useEffect, useRef } from 'react';
import { Animated } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { ActivityIndicator } from 'react-native-paper';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';

interface CustomerInviteLoadingScreenProps {}

const ANIMATION_DURATION = 2000;

export const CustomerInviteLoadingScreen: React.FC<
  CustomerInviteLoadingScreenProps
> = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const params = useParams();
  const { inviteId } = params;
  const isAuthenticated = getIsAuthenticated(store.getState());
  const [getSellerData, sellerData] = useLazyGetCustomerInviteDeatilsQuery();

  useEffect(() => {
    if (inviteId) {
      getSellerData({ inviteId: inviteId, forAllStatus: true });
      dispatch(
        updateLastlinkClicked({
          inviteId: inviteId,
          path: WEBROUTES.CUSTOMER_INVITE_LOADING_SCREEN,
        })
      );
    }
  }, [inviteId]);

  const navigateToLoginScreen = () => {
    navigate(`${WEBROUTES.LOGIN_SCREEN}`);
  };

  const navigateToVendorScreen = () => {
    navigate(WEBROUTES.VENDOR_SCREEN)
  }

  const checkAuth = () => {
    if (sellerData.isSuccess && sellerData.data) {
      if (isAuthenticated) {
        navigateToVendorScreen()
      } else {
        navigateToLoginScreen();
      }
    } else if (!sellerData.isUninitialized && sellerData.isError) {
      //navigate to some error screen -todo
    }
  };

  useEffect(() => {
    setTimeout(() => {
      checkAuth();
    }, ANIMATION_DURATION);
  }, [sellerData, isAuthenticated]);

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
      {sellerData.isLoading && (
        <ActivityIndicator animating={true} color={colors.zonoWhite.color} />
      )}
    </LinearGradient>
  );
};
