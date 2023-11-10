import { ALL_ROUTES, CFA_ROUTES } from '@zonofi/shared';
import {
  HomeLayout,
  PrincipalSelectionLayout,
  ReportsLayout,
  AppsSubscriptionLayout,
} from '../../../screens';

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
  {
    value: ALL_ROUTES.REPORTS_PAGE.path,
    element: ReportsLayout,
    permissions: ALL_ROUTES.REPORTS_PAGE.permissions,
  },
  {
    value: ALL_ROUTES.SELECT_PRINCIPAL_PAGE.path,
    element: PrincipalSelectionLayout,
    permissions: ALL_ROUTES.SELECT_PRINCIPAL_PAGE.permissions,
  },
  {
    value: CFA_ROUTES.REPORTS_PAGE.path,
    element: ReportsLayout,
    permissions: ALL_ROUTES.REPORTS_PAGE.permissions,
  },
  // {
  //   path: ALL_ROUTES.CONFIGURATIONS,
  //   element: AppsSubscriptionLayout,
  //   permissions: [...ALL_ROUTES.CONFIGURATIONS.permissions],
  //   isSellerPath: ALL_ROUTES.CONFIGURATIONS.isSellerPath,
  // },
];

export default miscSellerAppRoutes;
