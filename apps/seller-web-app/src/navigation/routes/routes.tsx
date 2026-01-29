import React, { useCallback, useEffect, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { isEmpty } from 'lodash';

import {
  dispatch,
  getIsAuthenticated,
  getIsSessionStarted,
  getLogInTracked,
  getUserData,
  updateIsSessionStarted,
  useAppSelector,
  useLazyGetUserChannelGroupsQuery,
  finService,
  getIsPaymentModalOpen,
  getIsWabaSetupDrawerOpen,
  updateIsPaymentModalOpen,
  updateIsWabaSetupDrawerOpen,
  getBookSlotDrawerOpen,
  updateBookSlotDrawerOpen,
  getIsEmbeddedSignupScreenOpen,
  updateIsEmbeddedSignupScreenOpen,
  getWorkspace,
  getCartModalState,
} from '@zonofi/seller-rtk-store';

import { isPathNoAuth } from '../navigator/utils/determine-app-render';
import {
  CountryCode,
  SupportedCurrency,
  SupportedLanguage,
} from '@zonofi/i18n';
import { AppEffects } from './app-effects';
import { OrdersCart } from '@zonofi/commerce-cart-stack';
import { PushNotificationPopUp } from '@zonofi/seller-design-system/push-notification-pop-up/push-notification-pop-up';
import { AppLayoutSkeleton } from '@zonofi/shared';

// -------------------------------
// 🔹 LAZY IMPORTS (CRITICAL)
// -------------------------------
const Navigator = React.lazy(() => import('../navigator/app-navigator'));
const PaymentModal = React.lazy(() =>
  import('@zonofi/seller-tour-stack').then((m) => ({ default: m.PaymentModal }))
);
const PaymentNudge = React.lazy(() =>
  import('@zonofi/seller-components').then((m) => ({ default: m.PaymentNudge }))
);
const BookSlotDrawer = React.lazy(() =>
  import('@zonofi/seller-components').then((m) => ({
    default: m.BookSlotDrawer,
  }))
);
const WabaSetupDrawerNew = React.lazy(() =>
  import('@zonofi/seller-components').then((m) => ({
    default: m.WabaSetupDrawerNew,
  }))
);
const EmbeddedSignupScreen = React.lazy(() =>
  import('@zonofi/seller-components').then((m) => ({
    default: m.EmbeddedSignupScreen,
  }))
);

// -------------------------------
// 🔹 ROUTES
// -------------------------------
function Routes() {
  const location = useLocation();

  const workspacesDetails = useAppSelector(getWorkspace);
  const workspaceId = workspacesDetails?.id;
  const userData = useAppSelector(getUserData);
  const isCartOpen = useAppSelector(getCartModalState);
  const userId = userData?.id;

  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const isPaymentModalOpen = useAppSelector(getIsPaymentModalOpen);
  const isWabaSetupDrawerOpen = useAppSelector(getIsWabaSetupDrawerOpen);
  const bookSlotDrawerOpen = useAppSelector(getBookSlotDrawerOpen);
  const isEmbeddedSignupScreenOpen = useAppSelector(
    getIsEmbeddedSignupScreenOpen
  );

  const isNoAuthPath = isPathNoAuth(location);
  const [getUserChannelGroups] = useLazyGetUserChannelGroupsQuery();

  // ----------------------------------
  // 🔹 i18n UPDATE (NO BLOCKING)
  // ----------------------------------
  useEffect(() => {
    if (!workspacesDetails) return;

    import('@zonofi/i18n').then(({ i18nService }) => {
      i18nService.updateConfig({
        currency: workspacesDetails.defaultCurrencyCode as SupportedCurrency,
        language: workspacesDetails.isoLanguageCode as SupportedLanguage,
        timezone: workspacesDetails.timeZone,
        countryCode: workspacesDetails.isoCountryCode as CountryCode,
      });
    });
  }, [workspacesDetails]);

  // ----------------------------------
  // 🔹 SESSION TRACKING (LIGHTWEIGHT)
  // ----------------------------------
  const loginTracked = useAppSelector(getLogInTracked);
  const isSessionStarted = useAppSelector(getIsSessionStarted);

  const trackSessionStart = useCallback(() => {
    finService.trackEvent('SESSION_START');
    dispatch(updateIsSessionStarted(true));
  }, []);

  const trackSessionEnd = useCallback(() => {
    dispatch(updateIsSessionStarted(false));
    finService.trackEvent('SESSION_END');
  }, []);

  useEffect(() => {
    if (isAuthenticated && !loginTracked && !isSessionStarted) {
      trackSessionStart();
    }
  }, [isAuthenticated, loginTracked, isSessionStarted]);

  useEffect(() => {
    const handleBeforeUnload = () => trackSessionEnd();
    window.addEventListener('pagehide', handleBeforeUnload);
    return () => window.removeEventListener('pagehide', handleBeforeUnload);
  }, []);

  // ----------------------------------
  // 🔹 POST-AUTH HEAVY WORK (IDLE)
  // ----------------------------------
  useEffect(() => {
    if (!isAuthenticated || isEmpty(workspaceId)) return;

    requestIdleCallback?.(() => {
      getUserChannelGroups({ sellerWorkspaceId: workspaceId });

      import('@zonofi/common').then(({ getConfigValue }) => {
        const intercomAppId = getConfigValue('INTERCOM_APP_ID');

        import('mixpanel-browser').then((mixpanel) => {
          mixpanel.default.init(getConfigValue('MIXPANEL_TOKEN'), {
            track_pageview: true,
            persistence: 'localStorage',
          });

          mixpanel.default.people.set({
            user_id: userId,
            email: userData?.email,
            name: `${userData?.firstName} ${userData?.lastName}`,
          });
        });

        finService.init(intercomAppId, {
          app_id: intercomAppId,
          email: userData?.email,
          name: `${userData?.firstName} ${userData?.lastName}`,
          user_id: userId,
        });
      });
    });
  }, [isAuthenticated, workspaceId]);

  // ----------------------------------
  // 🔹 PUBNUB (ONLY WHEN AUTHENTICATED)
  // ----------------------------------
  const pubnubProvider = useMemo(() => {
    if (!isAuthenticated || !userId) return null;

    return React.lazy(async () => {
      const [{ default: PubNub }, { PubNubProvider }, { getConfigValue }] =
        await Promise.all([
          import('pubnub'),
          import('pubnub-react'),
          import('@zonofi/common'),
        ]);

      const client = new PubNub({
        publishKey: getConfigValue('PUBNUB_PUBLISH_KEY'),
        subscribeKey: getConfigValue('PUBNUB_SUBSCRIBE_KEY'),
        userId,
        suppressLeaveEvents: true,
      });

      return {
        default: ({ children }) => (
          <PubNubProvider client={client}>{children}</PubNubProvider>
        ),
      };
    });
  }, [isAuthenticated, userId]);

  const Content = (
    <>
      {!isNoAuthPath && isAuthenticated && workspacesDetails?.role && (
        <PaymentNudge />
      )}
      <Navigator />

      {isCartOpen && <OrdersCart />}
      <PushNotificationPopUp />

      {isPaymentModalOpen && (
        <PaymentModal
          onSetupWaba={() => {
            dispatch(updateIsPaymentModalOpen(false));
            dispatch(updateIsWabaSetupDrawerOpen(true));
          }}
          setIsOpen={() => dispatch(updateIsPaymentModalOpen(false))}
        />
      )}

      {isWabaSetupDrawerOpen && (
        <WabaSetupDrawerNew
          isOpen
          onClose={() => dispatch(updateIsWabaSetupDrawerOpen(false))}
          setBookSlotDrawerOpen={() => dispatch(updateBookSlotDrawerOpen(true))}
        />
      )}

      {bookSlotDrawerOpen && (
        <BookSlotDrawer
          isOpen
          onClose={() => dispatch(updateBookSlotDrawerOpen(false))}
        />
      )}

      {isEmbeddedSignupScreenOpen && (
        <EmbeddedSignupScreen
          isEmbeddedSignupScreenOpen
          onClose={() => dispatch(updateIsEmbeddedSignupScreenOpen(false))}
        />
      )}
    </>
  );

  if (!pubnubProvider) {
    return Content;
  }

  const PubNubWrapper = pubnubProvider;

  return (
    <React.Suspense fallback={<AppLayoutSkeleton />}>
      <PubNubWrapper>
        <AppEffects />
        {Content}
      </PubNubWrapper>
    </React.Suspense>
  );
}

export default Routes;
