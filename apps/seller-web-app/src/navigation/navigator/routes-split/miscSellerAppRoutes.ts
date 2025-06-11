import { ALL_ROUTES } from '@zonofi/shared';
import { lazy } from 'react';

const HomeLayout = lazy(() =>
  import('../../../screens').then((m) => ({ default: m.HomeLayout }))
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
  {
    value: '/authenticate',
    element: HomeLayout,
    permissions: [],
  },
];

export default miscSellerAppRoutes;
