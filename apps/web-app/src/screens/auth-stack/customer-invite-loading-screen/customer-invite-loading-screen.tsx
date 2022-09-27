import { colors, FadeInView, ZonoLogo } from '@zonofi/zono-money-design-system';
import { searchParams, WEBROUTES } from '@zonofi/zono-money-helpers';
import {
  getIsAuthenticated,
  store,
  updateLastlinkClicked,
  getLastLinkClicked,
  getUserData,
  logOut,
  updatePayableAmount,
  useLazyGetCustomerInviteDeatilsQuery,
} from '@zonofi/zono-money-store';
import React, { useEffect } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { ActivityIndicator } from 'react-native-paper';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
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
  const lastLinkedClicked = getLastLinkClicked(store.getState());
  const userData = getUserData(store.getState());
  const storeInviteId = lastLinkedClicked.inviteId;

  const invitedUserOperations = (inviteId: string | undefined) => {
    if (inviteId) {
      getSellerData(inviteId);
      dispatch(
        updateLastlinkClicked({
          inviteId: inviteId,
          path: WEBROUTES.CUSTOMER_INVITE_LOADING_SCREEN,
        })
      );
    }
  };

  useEffect(() => {
    if (storeInviteId) {
      if (inviteId) {
        if (inviteId !== storeInviteId) {
          dispatch(logOut());
          dispatch(
            updatePayableAmount({
              amountToPay: 0,
              canPay: true,
            })
          );
          invitedUserOperations(inviteId);
        } else {
          invitedUserOperations(inviteId);
        }
      }
    } else {
      invitedUserOperations(inviteId);
    }
  }, [inviteId, storeInviteId]);

  const navigateToAuthScreen = (phoneNumber: string | undefined) => {
    if (phoneNumber) {
      const updatePhoneNumber = phoneNumber.replace('091', '');
      navigate(
        `${WEBROUTES.OTP_SCREEN}/${updatePhoneNumber}?${
          searchParams.INVITED_CHECK
        }=${true}`
      );
    } else {
      navigate(`${WEBROUTES.LOGIN_SCREEN}`);
    }
  };

  const navigateToVendorScreen = () => {
    navigate(WEBROUTES.VENDOR_SCREEN);
  };

  const checkAuth = () => {
    if (sellerData.isSuccess && sellerData.data) {
      if (isAuthenticated) {
        navigateToVendorScreen();
      } else {
        const phoneNumber = sellerData.data.buyer?.phone;
        navigateToAuthScreen(phoneNumber);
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
