import { ALL_ROUTES, CFA_ROUTES } from '@zonofi/shared';
import {
  HomeLayout,
  PrincipalSelectionLayout,
  ReportsLayout,
} from '../../../screens';

const miscSellerAppRoutes = [
  {
    path: '/',
    element: HomeLayout,
  },
  {
    path: ALL_ROUTES.HOME_PAGE,
    element: HomeLayout,
  },
  {
    path: ALL_ROUTES.REPORTS_PAGE,
    element: ReportsLayout,
  },
  {
    path: ALL_ROUTES.SELECT_PRINCIPAL_PAGE,
    element: PrincipalSelectionLayout,
  },
  {
    path: CFA_ROUTES.REPORTS_PAGE,
    element: ReportsLayout,
  },
];

export default miscSellerAppRoutes;
