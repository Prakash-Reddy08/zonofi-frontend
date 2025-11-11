import React, { useCallback, useEffect } from 'react';
import {
  TrackEventType,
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
} from '@zonofi/seller-rtk-store';
import PubNub from 'pubnub';
import { PubNubProvider } from 'pubnub-react';
import { getConfigValue } from '@zonofi/common';
import Navigator from '../navigator/app-navigator';
import { useLocation } from 'react-router-dom';
import mixpanel from 'mixpanel-browser';
import { isEmpty } from 'lodash';
import { PaymentModal } from '@zonofi/seller-tour-stack';
import {
  BookSlotDrawer,
  EmbeddedSignupScreen,
  WabaSetupDrawerNew,
  PaymentNudge,
} from '@zonofi/seller-components';
import {
  CountryCode,
  i18nService,
  SupportedCurrency,
  SupportedLanguage,
} from '@zonofi/i18n';
import { isPathNoAuth } from '../navigator/utils/determine-app-render';

function Routes() {
  const location = useLocation();
  const workspacesDetails = useAppSelector(getWorkspace);
  const workspaceId = workspacesDetails.id;
  const userData = useAppSelector(getUserData);
  const userId = userData.id;
  const isPaymentModalOpen = useAppSelector(getIsPaymentModalOpen);
  const isWabaSetupDrawerOpen = useAppSelector(getIsWabaSetupDrawerOpen);
  const bookSlotDrawerOpen = useAppSelector(getBookSlotDrawerOpen);
  const isEmbeddedSignupScreenOpen = useAppSelector(
    getIsEmbeddedSignupScreenOpen
  );
  const isNoAuthPath = isPathNoAuth(location);

  const mixPanelToken = getConfigValue('MIXPANEL_TOKEN');

  useEffect(() => {
    if (workspacesDetails) {
      i18nService.updateConfig({
        currency: workspacesDetails.defaultCurrencyCode as SupportedCurrency,
        language: workspacesDetails.isoLanguageCode as SupportedLanguage,
        timezone: workspacesDetails.timeZone,
        countryCode: workspacesDetails.isoCountryCode as CountryCode,
      });
    }
  }, [workspacesDetails]);

  const loginTracked = useAppSelector(getLogInTracked);
  const isSessionStarted = useAppSelector(getIsSessionStarted);
  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const [getUserChannelGroups] = useLazyGetUserChannelGroupsQuery();
  const intercomAppId = getConfigValue('INTERCOM_APP_ID');

  const trackSessionStart = useCallback(() => {
    finService.trackEvent(TrackEventType.SESSION_START);
    dispatch(updateIsSessionStarted(true));
  }, []);

  const trackSessionEnd = useCallback(() => {
    dispatch(updateIsSessionStarted(false));
    finService.trackEvent(TrackEventType.SESSION_END);
  }, []);

  React.useEffect(() => {
    if (isAuthenticated && !loginTracked && !isSessionStarted) {
      trackSessionStart();
    }
  }, [isAuthenticated, isSessionStarted, loginTracked]);

  useEffect(() => {
    const handleBeforeUnload = async (event) => {
      event.preventDefault();
      trackSessionEnd();
    };
    window.addEventListener('pagehide', handleBeforeUnload);
    return () => {
      window.removeEventListener('pagehide', handleBeforeUnload);
    };
  }, []);

  useEffect(() => {
    if (!isAuthenticated) {
      i18nService.reset();
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (isAuthenticated) {
      finService.trackNavigation({ location });
    }
  }, [location]);

  useEffect(() => {
    if (isAuthenticated && !isEmpty(workspaceId)) {
      getUserChannelGroups({ sellerWorkspaceId: workspaceId });
      finService.init(intercomAppId, {
        app_id: intercomAppId,
        email: userData?.email,
        name: userData?.firstName + ' ' + userData?.lastName,
        user_id: userData?.id,
      });
      mixpanel.init(mixPanelToken, {
        debug: true,
        track_pageview: true,
        persistence: 'localStorage',
      });
      mixpanel.people.set({
        user_id: userData?.id,
        email: userData?.email,
        name: userData?.firstName + ' ' + userData?.lastName,
      });
    }
  }, [workspaceId, isAuthenticated]);

  const pubnub = new PubNub({
    publishKey: getConfigValue('PUBNUB_PUBLISH_KEY'),
    subscribeKey: getConfigValue('PUBNUB_SUBSCRIBE_KEY'),
    secretKey: getConfigValue('PUBNUB_SECRET_KEY'),
    userId: userId || 'unknown-web-user',
    suppressLeaveEvents: true,
    // logVerbosity: true,
  });

  return (
    <PubNubProvider client={pubnub}>
      {!isNoAuthPath && isAuthenticated && workspacesDetails?.role && (
        <PaymentNudge />
      )}
      <Navigator />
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
          isOpen={isWabaSetupDrawerOpen}
          onClose={() => dispatch(updateIsWabaSetupDrawerOpen(false))}
          setBookSlotDrawerOpen={() => dispatch(updateBookSlotDrawerOpen(true))}
        />
      )}
      {bookSlotDrawerOpen && (
        <BookSlotDrawer
          isOpen={bookSlotDrawerOpen}
          onClose={() => dispatch(updateBookSlotDrawerOpen(false))}
        />
      )}
      {isEmbeddedSignupScreenOpen && (
        <EmbeddedSignupScreen
          isEmbeddedSignupScreenOpen={isEmbeddedSignupScreenOpen}
          onClose={() => dispatch(updateIsEmbeddedSignupScreenOpen(false))}
        />
      )}
    </PubNubProvider>
  );
}

export default Routes;
