import { LoggedInUserType } from '@zonofi/seller-rtk-store';
import {
  ALL_ROUTES,
  CFA_COMMERCE_APP_ROUTES,
  CUSTOMER_COMMERCE_APP_ROUTES,
  PRINCIPAL_COMMERCE_APP_ROUTES,
  SUPPORT_USER_ROUTES,
} from '@zonofi/shared';
import { isEmpty } from 'lodash';
import { matchRoutes, Location } from 'react-router-dom';
import onboardingRoutes from '../routes-split/onboardingRoutes';
import noAuthRoutes from '../routes-split/no-auth-routes';

export function determineShouldCommerceAppBeRendered(
  loggedInUserType,
  location
) {
  const allRoutes =
    loggedInUserType !== 'distributor'
      ? Object.values({
          ...PRINCIPAL_COMMERCE_APP_ROUTES,
          ...CFA_COMMERCE_APP_ROUTES,
        }).map((item) => ({
          path: item,
        }))
      : Object.values(CUSTOMER_COMMERCE_APP_ROUTES).map((item) => ({
          path: item.path,
        }));

  const matches = matchRoutes(allRoutes, location.pathname);

  return !isEmpty(matches);
}

export function determineShouldCommunicationAppBeRendered(
  location,
  loggedInUserType
) {
  let matching = false;

  if (
    location.pathname.split('/').includes('communication') ||
    location.pathname.split('/').includes('thread') ||
    location.pathname.split('/').includes('campaigns')
  ) {
    matching = true;
  }

  return matching;
}

export function determineShouldSupportAppBeRendered(
  loggedInUserType: LoggedInUserType,
  location: Location
) {
  if (
    loggedInUserType === 'support' ||
    location.pathname === SUPPORT_USER_ROUTES.CUSTOMERS_LIST
  ) {
    return true;
  }

  // Only render SupportWebApp for the specific customers list route
  if (location.pathname === SUPPORT_USER_ROUTES.CUSTOMERS_LIST) {
    return true;
  }

  return false;
}

export function determineShouldSuperAdminAppBeRendered(
  loggedInUserType: LoggedInUserType,
  location: Location
) {
  if (
    loggedInUserType === 'super-admin' &&
    location.pathname !== ALL_ROUTES.LOGIN.path &&
    location.pathname !== ALL_ROUTES.OTP.path
  ) {
    return true;
  }
  return false;
}

export function isPathOnboarding(location: Location) {
  return onboardingRoutes.map(({ value }) => value).includes(location.pathname);
}

export function isPathNoAuth(location: Location) {
  return noAuthRoutes.map(({ value }) => value).includes(location.pathname);
}
