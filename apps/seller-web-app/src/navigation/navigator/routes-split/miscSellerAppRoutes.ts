import {
  ALL_ROUTES,
  CFA_ROUTES,
  PRINCIPAL_COMMERCE_APP_ROUTES,
} from '@zonofi/shared';
import {
  HomeLayout,
  PrincipalSelectionLayout,
  ReportsLayout,
  AppsSubscriptionLayout,
  ChecklistComponentTest,
  ChecklistComponentDemo,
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
    value: ALL_ROUTES.BASE_ROUTE.path,
    element: ChecklistComponentTest,
    permissions: ALL_ROUTES.BASE_ROUTE.permissions,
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
    value: ALL_ROUTES.CHECKLIST_ROUTE.path,
    element: ChecklistComponentDemo,
    permissions: ALL_ROUTES.SELECT_PRINCIPAL_PAGE.permissions,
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
