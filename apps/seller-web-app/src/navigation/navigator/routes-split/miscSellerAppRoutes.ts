import { ALL_ROUTES } from '@zonofi/shared';
import { lazy } from 'react';

const HomeLayout = lazy(() =>
  import('../../../screens').then((m) => ({ default: m.HomeLayout }))
);

const PrincipalSelectionLayout = lazy(() =>
  import('../../../screens').then((m) => ({
    default: m.PrincipalSelectionLayout,
  }))
);

const miscSellerAppRoutes = [
  {
    value: '',
    element: HomeLayout,
    permissions: [],
  },
  {
    value: ALL_ROUTES.HOME_PAGE.path,
    element: HomeLayout,
    permissions: ALL_ROUTES.HOME_PAGE.permissions,
  },
  // {
  //   value: PRINCIPAL_COMMERCE_APP_ROUTES.REPORTS_LIST,
  //   element: ReportsLayout,
  //   permissions:  ALL_ROUTES.SELECT_PRINCIPAL_PAGE.permissions,
  // },
  {
    value: ALL_ROUTES.SELECT_PRINCIPAL_PAGE.path,
    element: PrincipalSelectionLayout,
    permissions: ALL_ROUTES.SELECT_PRINCIPAL_PAGE.permissions,
  },
  {
    value: '/authenticate',
    element: HomeLayout,
    permissions: [],
  },
  // {
  //   value: CFA_ROUTES.REPORTS_PAGE.path,
  //   element: ReportsLayout,
  //   permissions: ALL_ROUTES.SELECT_PRINCIPAL_PAGE.permissions,
  // },
  // {
  //   path: ALL_ROUTES.CONFIGURATIONS,
  //   element: AppsSubscriptionLayout,
  //   permissions: [...ALL_ROUTES.CONFIGURATIONS.permissions],
  //   isSellerPath: ALL_ROUTES.CONFIGURATIONS.isSellerPath,
  // },
];

export default miscSellerAppRoutes;
