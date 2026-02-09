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
import { onboardingRoutes } from '../routes-split/onboardingRoutes';
import { noAuthRoutes } from '../routes-split/no-auth-routes';

export function determineShouldTurnoverSchemesAppBeRendered(
  loggedInUserType,
  location
) {
  const turnoverSchemesRoutes = [
    CFA_COMMERCE_APP_ROUTES.TURNOVER_SCHEMES_LIST,
    CFA_COMMERCE_APP_ROUTES.TURNOVER_SCHEMES_INVOICES,
    CFA_COMMERCE_APP_ROUTES.TURNOVER_SCHEMES_CUSTOMERS,
    CFA_COMMERCE_APP_ROUTES.TURNOVER_SCHEMES_DETAILS,
    CFA_COMMERCE_APP_ROUTES.CREATE_TURNOVER_SCHEME,
    CFA_COMMERCE_APP_ROUTES.TURNOVER_SCHEMES_INVOICE_DETAILS,
    PRINCIPAL_COMMERCE_APP_ROUTES.TURNOVER_SCHEMES_LIST,
    PRINCIPAL_COMMERCE_APP_ROUTES.TURNOVER_SCHEMES_INVOICES,
    PRINCIPAL_COMMERCE_APP_ROUTES.TURNOVER_SCHEMES_CUSTOMERS,
    PRINCIPAL_COMMERCE_APP_ROUTES.TURNOVER_SCHEMES_DETAILS,
    PRINCIPAL_COMMERCE_APP_ROUTES.CREATE_TURNOVER_SCHEME,
    PRINCIPAL_COMMERCE_APP_ROUTES.TURNOVER_SCHEMES_INVOICE_DETAILS,
    CFA_COMMERCE_APP_ROUTES.TURNOVER_CUSTOMERS_DETAILS,
  ].map((item) => ({
    path: item,
  }));

  const matches = matchRoutes(turnoverSchemesRoutes, location.pathname);

  return !isEmpty(matches);
}

export function determineShouldCommerceAppBeRendered(
  loggedInUserType,
  location
) {
  // Exclude turnover schemes routes from commerce app
  const turnoverSchemesRoutes = [
    CFA_COMMERCE_APP_ROUTES.TURNOVER_SCHEMES_LIST,
    CFA_COMMERCE_APP_ROUTES.TURNOVER_SCHEMES_INVOICES,
    CFA_COMMERCE_APP_ROUTES.TURNOVER_SCHEMES_CUSTOMERS,
    CFA_COMMERCE_APP_ROUTES.TURNOVER_SCHEMES_DETAILS,
    CFA_COMMERCE_APP_ROUTES.CREATE_TURNOVER_SCHEME,
    PRINCIPAL_COMMERCE_APP_ROUTES.TURNOVER_SCHEMES_LIST,
    PRINCIPAL_COMMERCE_APP_ROUTES.TURNOVER_SCHEMES_INVOICES,
    PRINCIPAL_COMMERCE_APP_ROUTES.TURNOVER_SCHEMES_CUSTOMERS,
    PRINCIPAL_COMMERCE_APP_ROUTES.TURNOVER_SCHEMES_DETAILS,
    PRINCIPAL_COMMERCE_APP_ROUTES.CREATE_TURNOVER_SCHEME,
  ];

  const allRoutes =
    loggedInUserType !== 'distributor'
      ? Object.values({
          ...PRINCIPAL_COMMERCE_APP_ROUTES,
          ...CFA_COMMERCE_APP_ROUTES,
        })
          .filter((route) => !turnoverSchemesRoutes.includes(route))
          .map((item) => ({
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
  return onboardingRoutes.map(({ path }) => path).includes(location.pathname);
}

export function isPathNoAuth(location: Location) {
  return noAuthRoutes.map(({ path }) => path).includes(location.pathname);
}
