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
  },
  {
    value: ALL_ROUTES.HOME_PAGE.path,
    element: HomeLayout,
  },
  {
    value: ALL_ROUTES.REPORTS_PAGE.path,
    element: ReportsLayout,
  },
  {
    value: ALL_ROUTES.SELECT_PRINCIPAL_PAGE.path,
    element: PrincipalSelectionLayout,
  },
  {
    value: CFA_ROUTES.REPORTS_PAGE.path,
    element: ReportsLayout,
  },
  {
    path: ALL_ROUTES.CONFIGURATIONS,
    element: AppsSubscriptionLayout,
  },
];

export default miscSellerAppRoutes;
